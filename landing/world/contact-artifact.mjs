/* Builds a shareable contact sheet of everything in world/out/, with the frames
 * downscaled and inlined so the page stands alone. Run render.mjs first. */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PLAYWRIGHT_FALLBACK = "C:/Qorpera_Base/node_modules/playwright-core/index.js";
const pw = await import("playwright-core").catch(() => import("file://" + (process.env.C41_PLAYWRIGHT || PLAYWRIGHT_FALLBACK)));
const chromium = pw.chromium || pw.default?.chromium;

import { SIZES } from "./frames.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, "out");
const DEST = process.argv[2] || path.join(HERE, "out", "contact-sheet.html");
const MAX_EDGE = 660;

const manifest = JSON.parse(fs.readFileSync(path.join(OUT, "manifest.json"), "utf8"));

const browser = await chromium.launch({
  executablePath: process.env.C41_CHROME || "C:/Users/jonas/AppData/Local/ms-playwright/chromium-1228/chrome-win64/chrome.exe",
});
const pg = await browser.newPage();
await pg.goto("about:blank");

for (const m of manifest) {
  const raw = "data:image/png;base64," + fs.readFileSync(path.join(OUT, m.file)).toString("base64");
  m.preview = await pg.evaluate(
    async ([src, max]) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const s = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * s);
      c.height = Math.round(img.height * s);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL("image/webp", 0.88);
    },
    [raw, MAX_EDGE],
  );
  process.stdout.write(`  ${m.file}\n`);
}
await browser.close();

const groups = new Map();
for (const m of manifest) {
  if (!groups.has(m.format)) groups.set(m.format, []);
  groups.get(m.format).push(m);
}

const BLURB = {
  "01 The Turn": "A six-beat storyboard. Opens on something the viewer already has, closes on the mark completing 41&nbsp;&rarr;&nbsp;AI and settling back to 41.",
  "02 One Sentence": "The composer is the ad. A real line somebody would type, and the true thing that happens next.",
  "03 Staff Portrait": "One character, its own colour as the only light in frame, its job in one line. A set of seven, so the cast is learned before the download.",
  "04 Night Shift": "The one dark frame. The staff are absent, and that is the point.",
  "05 Two Founders": "The friends story, and the only frame in the universe that contains humans.",
  "06 Proof": "The real product shell, undecorated. Where a sceptic goes to check the claim.",
};

const sections = [...groups.entries()]
  .map(
    ([format, items]) =>
      `<section class="fmt"><div class="fmt__head"><h2>${format.replace(/^(\d+)\s/, '<i>$1</i> ')}</h2>` +
      `<p>${BLURB[format] || ""}</p></div><div class="grid">` +
      items
        .map(
          (m) =>
            `<figure><div class="shot"><img src="${m.preview}" alt="${m.title.replace(/"/g, "&quot;")}" loading="lazy"></div>` +
            `<figcaption><b>${m.title}</b><span>${m.w}&times;${m.h} &middot; ${SIZES[m.size].use}</span>` +
            `<i>${m.note || ""}</i></figcaption></figure>`,
        )
        .join("") +
      `</div></section>`,
  )
  .join("");

const total = manifest.length;

fs.writeFileSync(
  DEST,
  `<title>Company41 Campaign Frames</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400..900&family=Geist:wght@300..700&family=Geist+Mono:wght@400..600&display=swap">
<style>
/* Single-theme by decision: the ground being white is the first law of this
 * universe, so a dark variant would contradict the thing being shown. Every
 * colour is painted explicitly so the page holds on either host ground. */
:root{
  --paper:#fff; --ink:#0b0b0b; --slate:#545a69; --line:rgba(11,11,11,.11); --soft:rgba(11,11,11,.07);
  --lime:#c9fa2e; --blue:#2d6ff2;
  --display:"Playfair Display",Georgia,serif;
  --text:"Geist","Helvetica Neue",Arial,sans-serif;
  --mono:"Geist Mono",ui-monospace,Menlo,monospace;
  color-scheme:light;
}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--text);font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}
.wrap{width:min(1240px,100%);margin:0 auto;padding-inline:clamp(22px,5vw,60px)}
.head{padding-block:clamp(56px,9vw,104px) clamp(34px,5vw,56px)}
.eyebrow{display:inline-flex;align-items:center;gap:9px;margin:0 0 18px;font-family:var(--mono);font-size:11.5px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--slate)}
.eyebrow::before{content:"";width:17px;height:4px;background:var(--lime);flex:none}
h1{font-family:var(--display);font-weight:600;font-size:clamp(40px,6.4vw,80px);letter-spacing:-.028em;line-height:.98;margin:0;text-wrap:balance;max-width:15ch}
.lede{margin:26px 0 0;max-width:60ch;font-size:clamp(18px,1.6vw,20.5px);line-height:1.55;color:#2a2d34}
.meta{margin-top:clamp(30px,4vw,44px);display:flex;flex-wrap:wrap;gap:9px 32px;font-family:var(--mono);font-size:11.5px;letter-spacing:.13em;text-transform:uppercase;color:var(--slate)}
.fmt{padding-block:clamp(40px,5.5vw,66px);border-top:1px solid var(--line)}
.fmt__head{max-width:64ch;margin-bottom:clamp(26px,3.4vw,38px)}
h2{font-family:var(--display);font-weight:600;font-size:clamp(27px,3.2vw,40px);letter-spacing:-.024em;line-height:1;margin:0}
h2 i{font-style:normal;font-family:var(--mono);font-size:.35em;letter-spacing:.14em;color:var(--slate);vertical-align:middle;margin-right:.7em}
.fmt__head p{margin:13px 0 0;color:var(--slate);font-size:16px;line-height:1.5}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:clamp(22px,2.6vw,34px)}
figure{margin:0;min-width:0}
.shot{border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--paper);line-height:0}
img{width:100%;height:auto;display:block}
figcaption{margin-top:12px;font-size:14.5px;line-height:1.45}
figcaption b{display:block;font-weight:600}
figcaption span{display:block;font-family:var(--mono);font-size:10.5px;letter-spacing:.11em;text-transform:uppercase;color:var(--slate);margin-top:4px}
figcaption i{display:block;font-style:normal;color:var(--slate);margin-top:6px;font-size:13.5px;line-height:1.45}
.foot{padding-block:clamp(40px,5vw,64px);border-top:1px solid var(--line)}
.foot p{margin:0 0 1em;max-width:66ch;color:var(--slate);font-size:15.5px;line-height:1.55}
.foot p:last-child{margin-bottom:0}
.foot code{font-family:var(--mono);font-size:.88em;color:var(--ink)}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
<div class="wrap">
  <header class="head">
    <p class="eyebrow">The White Floor &mdash; built</p>
    <h1>${total} frames, composed from one set of parts.</h1>
    <p class="lede">Every frame below is generated from <code>world/frames.mjs</code> using only world primitives &mdash; the floor, the light rig, real product surfaces, the seven staff and the mark. They render at real channel sizes, from the same glyph geometry and cast art the live site uses, so an ad and the product cannot drift apart.</p>
    <p class="meta"><span>Company41</span><span>Campaign kit v1</span><span>${total} frames &middot; 6 formats</span></p>
  </header>
  ${sections}
  <footer class="foot">
    <p><b>Where these live:</b> <code>prototypes/company41-landing/world/</code>. Re-render everything with <code>node world/render.mjs</code>; the PNGs land in <code>world/out/</code> ready to upload.</p>
    <p><b>One placeholder:</b> the founder avatars in format 05 are abstract gradients, not people. They are the only humans the universe permits, and they need real photography before any paid run &mdash; a stock face is a fake customer.</p>
  </footer>
</div>`,
  "utf8",
);

console.log(`\nwrote ${DEST} (${(fs.statSync(DEST).size / 1024 / 1024).toFixed(2)} MB)`);
