/* =============================================================================
 * THE WHITE FLOOR — renderer.
 *
 * Turns the frame catalogue into real PNGs at real channel sizes, ready to
 * upload. Run it after any change to world.css, world.mjs or frames.mjs:
 *
 *   node world/render.mjs            # everything
 *   node world/render.mjs portrait   # only frames whose id matches
 *
 * Output lands in world/out/<format>/<id>--<size>.png plus world/out/index.html,
 * a contact sheet of the whole campaign.
 * ========================================================================== */

import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FRAMES, SIZES } from "./frames.mjs";

/* playwright-core is not a dependency of this prototype — it is borrowed from
 * the Qorpera_Base checkout, which already has it and the matching browser.
 * Set C41_PLAYWRIGHT to override if that checkout moves. */
const PLAYWRIGHT_FALLBACK = "C:/Qorpera_Base/node_modules/playwright-core/index.js";
const pw = await import("playwright-core").catch(() =>
  import("file://" + (process.env.C41_PLAYWRIGHT || PLAYWRIGHT_FALLBACK)),
);
/* playwright-core is CommonJS, so a file:// import puts its exports on .default. */
const chromium = pw.chromium || pw.default?.chromium;
if (!chromium) throw new Error("playwright-core found but chromium export is missing");

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, "out");
const TMP = path.join(HERE, ".render.html");

/* The browser has to run from a document inside world/ so that world.css's
 * ../node_modules font URLs and the cast's ../public/creatures art resolve. */
function page(frame, size) {
  const { w, h } = SIZES[size];
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<link rel="stylesheet" href="./world.css">
<style>html,body{background:#ffffff;display:grid;place-items:start;}</style>
</head><body>
<div class="frame${frame.night ? " frame--night" : ""}" style="--w:${w};--h:${h}">${frame.html()}</div>
</body></html>`;
}

const CAST_ART = ["pebble", "folio", "brain", "wisp", "halo", "ribbon", "bloom"].map((id) => `../public/creatures/${id}.png`);

/* The frames have to be served over HTTP, not opened from disk: CSS mask-image
 * is CORS-restricted (unlike background-image), and every file:// URL is its own
 * opaque origin, so every character silently renders as an empty box. This is
 * also how the art loads on the live site, so what renders here is what ships. */
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".png": "image/png", ".woff2": "font/woff2", ".mjs": "text/javascript", ".js": "text/javascript" };

function serve(root) {
  const server = http.createServer((req, res) => {
    const rel = decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "");
    const file = path.join(root, rel);
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end("not found");
      return;
    }
    res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve({ server, port: server.address().port }));
  });
}

async function settle(pg) {
  /* Masks are CSS background images, which do not participate in the load
   * event, so a screenshot can beat the art into the frame. Decode them
   * explicitly, then let fonts finish, then give layout one frame. */
  await pg.evaluate(async (urls) => {
    await Promise.all(
      urls.map(
        (u) =>
          new Promise((res) => {
            const img = new Image();
            img.onload = img.onerror = () => res();
            img.src = u;
          }),
      ),
    );
    await document.fonts.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  }, CAST_ART);
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function main() {
  const filter = process.argv[2];
  const wanted = filter ? FRAMES.filter((f) => f.id.includes(filter) || slug(f.format).includes(filter)) : FRAMES;
  if (!wanted.length) {
    console.error(`No frames match "${filter}".`);
    process.exit(1);
  }

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  const { server, port } = await serve(path.resolve(HERE, ".."));

  const browser = await chromium.launch({
    executablePath: process.env.C41_CHROME || "C:/Users/jonas/AppData/Local/ms-playwright/chromium-1228/chrome-win64/chrome.exe",
  });
  const context = await browser.newContext({ deviceScaleFactor: 1 });
  const pg = await context.newPage();
  const errors = [];
  pg.on("pageerror", (e) => errors.push(String(e)));
  /* A failed asset is fatal, not cosmetic: a character whose art does not load
   * renders as an empty box and the frame still screenshots happily. */
  pg.on("requestfailed", (r) => errors.push(`asset failed: ${r.url()} (${(r.failure() || {}).errorText})`));
  pg.on("response", (r) => { if (r.status() >= 400) errors.push(`asset ${r.status()}: ${r.url()}`); });

  const manifest = [];
  let n = 0;

  for (const frame of wanted) {
    for (const size of frame.sizes) {
      const { w, h } = SIZES[size];
      fs.writeFileSync(TMP, page(frame, size), "utf8");
      await pg.setViewportSize({ width: w, height: h });
      await pg.goto(`http://127.0.0.1:${port}/world/.render.html`, { waitUntil: "load" });
      await settle(pg);

      const dir = path.join(OUT, slug(frame.format));
      fs.mkdirSync(dir, { recursive: true });
      const file = path.join(dir, `${frame.id}--${size}.png`);
      const el = await pg.$(".frame");
      await el.screenshot({ path: file });

      manifest.push({ ...frame, html: undefined, size, w, h, file: path.relative(OUT, file).replace(/\\/g, "/") });
      n += 1;
      process.stdout.write(`  ${frame.id} @ ${size} (${w}x${h})\n`);
    }
  }

  await browser.close();
  server.close();
  fs.rmSync(TMP, { force: true });

  fs.writeFileSync(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2), "utf8");
  contactSheet(manifest);

  console.log(`\n${n} frames rendered to world/out/`);
  if (errors.length) {
    console.error("\nPage errors:");
    for (const e of errors) console.error("  " + e);
    process.exit(1);
  }
}

/* A contact sheet, so the whole campaign can be judged as one thing rather than
 * as a folder of files. */
function contactSheet(manifest) {
  const groups = new Map();
  for (const m of manifest) {
    if (!groups.has(m.format)) groups.set(m.format, []);
    groups.get(m.format).push(m);
  }
  const sections = [...groups.entries()]
    .map(
      ([format, items]) =>
        `<section><h2>${format}</h2><div class="grid">` +
        items
          .map(
            (m) =>
              `<figure><a href="${m.file}"><img src="${m.file}" alt="${m.title}" loading="lazy"></a>` +
              `<figcaption><b>${m.title}</b><span>${m.size} &middot; ${m.w}&times;${m.h} &middot; ${SIZES[m.size].use}</span>` +
              `<i>${m.note || ""}</i></figcaption></figure>`,
          )
          .join("") +
        `</div></section>`,
    )
    .join("");

  fs.writeFileSync(
    path.join(OUT, "index.html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Company41 campaign frames</title>
<link rel="stylesheet" href="../world.css">
<style>
body{background:#fff;color:#0b0b0b;font-family:var(--font-text);margin:0;padding:56px 40px 90px}
h1{font-family:var(--font-display);font-weight:600;font-size:54px;letter-spacing:-.028em;line-height:1;margin:0 0 10px}
.sub{color:#545a69;margin:0 0 54px;font-size:17px}
h2{font-family:var(--font-display);font-weight:600;font-size:29px;letter-spacing:-.022em;margin:0 0 22px;padding-top:34px;border-top:1px solid rgba(11,11,11,.11)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:30px;margin-bottom:44px}
figure{margin:0}
img{width:100%;height:auto;display:block;border:1px solid rgba(11,11,11,.11);border-radius:10px;background:#fff}
figcaption{margin-top:11px;font-size:14px;line-height:1.45}
figcaption b{display:block;font-weight:600}
figcaption span{display:block;font-family:var(--font-mono);font-size:10.5px;letter-spacing:.11em;text-transform:uppercase;color:#545a69;margin-top:3px}
figcaption i{display:block;font-style:normal;color:#545a69;margin-top:5px}
</style></head><body>
<h1>Company41 &mdash; campaign frames</h1>
<p class="sub">${manifest.length} frames, rendered from <code>world/frames.mjs</code>. Every one is composed only from world primitives.</p>
${sections}
</body></html>`,
    "utf8",
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
