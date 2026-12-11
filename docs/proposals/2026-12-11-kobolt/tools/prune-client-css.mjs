// Trims the released client's compiled CSS down to what hero.html uses.
//
//   node tools/prune-client-css.mjs <full-client.css> <hero-url> <out.css>
//
// <full-client.css> is app-*.css + deferred-*.css from a qorpera_base build of
// packages/web (node scripts/build.mjs), joined. hero.html must be served at
// <hero-url> with that full file as hero/client.css while this runs. The script
// plays the hero timeline in Chromium at both iframe sizes (1440x860 and
// 390x760, plus reduced motion), records every selector that matched an element
// at any moment, and keeps only those rules, the at-rules around them, the
// keyframes they name, @property and the upright Source Sans 3 face.

import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const [input, url, output] = process.argv.slice(2);
if (!input || !url || !output) {
  console.error("usage: node tools/prune-client-css.mjs <full.css> <hero-url> <out.css>");
  process.exit(1);
}

const landing = fileURLToPath(new URL("../../../../landing/package.json", import.meta.url));
const postcss = createRequire(landing)("postcss");
const { chromium } = createRequire(import.meta.url)("playwright");

const root = postcss.parse(readFileSync(input, "utf8"));
const selectors = new Set();
root.walkRules((rule) => {
  if (rule.parent?.type === "atrule" && /keyframes$/.test(rule.parent.name)) return;
  for (const s of rule.selectors) selectors.add(s);
});

const DYNAMIC = /:(hover|focus|focus-visible|focus-within|active|visited|link|target|autofill|-webkit-[\w-]+|-moz-[\w-]+)(?![\w-])/g;
const probe = (s) => s.replace(/::?(before|after|placeholder|selection|marker|backdrop|first-line|first-letter|file-selector-button|-webkit-[\w-]+|-moz-[\w-]+)(?![\w-])(\([^()]*\))?/g, "").replace(DYNAMIC, "");

async function sample(browser, viewport, reducedMotion) {
  const page = await browser.newPage({ viewport, reducedMotion });
  await page.goto(url);
  const pending = [...selectors];
  const seen = new Set();
  const end = Date.now() + 36000;
  while (Date.now() < end) {
    const hits = await page.evaluate(({ list, dyn }) => {
      const strip = (s) => s.replace(/:{1,2}[\w-]+(\([^()]*\))?/g, "");
      const out = [];
      for (const [orig, p] of list) {
        const q = p.trim() || "*";
        let hit = false;
        try { hit = !!document.querySelector(q); } catch { try { hit = !!document.querySelector(strip(q).trim() || "*"); } catch {} }
        if (hit) out.push(orig);
      }
      return out;
    }, { list: pending.filter((s) => !seen.has(s)).map((s) => [s, probe(s)]) });
    for (const h of hits) seen.add(h);
    await page.waitForTimeout(reducedMotion === "reduce" ? 2000 : 150);
    if (reducedMotion === "reduce" && Date.now() > end - 29000) break;
  }
  await page.close();
  return seen;
}

const browser = await chromium.launch();
const runs = await Promise.all([
  sample(browser, { width: 1440, height: 860 }, "no-preference"),
  sample(browser, { width: 390, height: 760 }, "no-preference"),
  sample(browser, { width: 1440, height: 860 }, "reduce"),
  sample(browser, { width: 390, height: 760 }, "reduce"),
]);
await browser.close();
const used = new Set(runs.flatMap((r) => [...r]));

root.walkRules((rule) => {
  if (rule.parent?.type === "atrule" && /keyframes$/.test(rule.parent.name)) return;
  const keep = rule.selectors.filter((s) => used.has(s));
  if (!keep.length) rule.remove();
  else rule.selectors = keep;
});

const animations = new Set();
root.walkDecls(/^animation(-name)?$/, (d) => {
  for (const part of d.value.split(",")) for (const w of part.trim().split(/\s+/)) animations.add(w);
});
root.walkAtRules((at) => {
  if (/keyframes$/.test(at.name) && !animations.has(at.params.trim())) at.remove();
  if (at.name === "font-face" && /font-style:\s*italic/.test(at.toString())) at.remove();
});
let removed = true;
while (removed) {
  removed = false;
  root.walkAtRules((at) => {
    if (at.nodes && at.nodes.length === 0 && !/^(property|font-face|layer)$/.test(at.name)) { at.remove(); removed = true; }
  });
}

writeFileSync(output, root.toResult().css);
console.log(`selectors kept ${used.size} of ${selectors.size}; ${readFileSync(input).length} -> ${readFileSync(output).length} bytes`);
