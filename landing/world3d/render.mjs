/* =============================================================================
 * THE WHITE FLOOR — headless renderer.
 *
 * Drives the same stage the browser viewer runs, one frame at a time, and hands
 * the frames to ffmpeg. Time is stepped explicitly rather than sampled off a
 * clock, so a render is deterministic: the same shot always produces the same
 * file, however long a frame took to draw.
 *
 *   node world3d/render.mjs still establish 4.5          # one frame to look at
 *   node world3d/render.mjs clip through-the-glass       # a vertical mp4
 *   node world3d/render.mjs clip establish --size 1920x1080 --fps 30
 * ========================================================================== */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PLAYWRIGHT_FALLBACK = "C:/Qorpera_Base/node_modules/playwright-core/index.js";
const pw = await import("playwright-core").catch(() => import("file://" + (process.env.C41_PLAYWRIGHT || PLAYWRIGHT_FALLBACK)));
const chromium = pw.chromium || pw.default?.chromium;

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const OUT = path.join(HERE, "out");

const MIME = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript",
  ".mjs": "text/javascript", ".png": "image/png", ".woff2": "font/woff2", ".json": "application/json",
};

function serve(root) {
  const server = http.createServer((req, res) => {
    const rel = decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "");
    const file = path.join(root, rel);
    if (rel === "favicon.ico") { res.writeHead(204).end(); return; }
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end("not found");
      return;
    }
    res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((r) => server.listen(0, "127.0.0.1", () => r({ server, port: server.address().port })));
}

/* Headless Chromium has no GPU. SwiftShader draws the same pixels on the CPU —
 * slower per frame, but identical output and no machine to keep alive. */
const GL_FLAGS = [
  "--use-gl=angle",
  "--use-angle=swiftshader",
  "--enable-unsafe-swiftshader",
  "--disable-lcd-text",
  "--force-color-profile=srgb",
];

function parseArgs(argv) {
  const opts = { size: null, fps: 30 };
  const positional = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--size") opts.size = argv[(i += 1)];
    else if (argv[i] === "--fps") opts.fps = Number(argv[(i += 1)]);
    else positional.push(argv[i]);
  }
  return { opts, positional };
}

async function openStage(port, w, h) {
  const browser = await chromium.launch({
    executablePath: process.env.C41_CHROME || "C:/Users/jonas/AppData/Local/ms-playwright/chromium-1228/chrome-win64/chrome.exe",
    args: GL_FLAGS,
  });
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const problems = [];
  page.on("pageerror", (e) => problems.push("page error: " + e));
  page.on("console", (m) => { if (m.type() === "error") problems.push("console: " + m.text()); });
  page.on("requestfailed", (r) => problems.push(`asset failed: ${r.url()}`));

  await page.goto(`http://127.0.0.1:${port}/world3d/index.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.C41 && window.C41.ready, null, { timeout: 60000 });
  /* Stop the viewer loop before touching the clock; see main.mjs. */
  await page.evaluate(() => {
    window.__c41Manual = true;
    /* The controls sit over the canvas, and an element screenshot captures
     * whatever overlaps the box — leave them up and every frame ships with a
     * row of buttons burned into it. */
    const ui = document.getElementById("ui");
    if (ui) ui.style.display = "none";
  });
  await page.waitForTimeout(120);
  return { browser, page, problems };
}

async function shootFrame(page, shot, t) {
  await page.evaluate(
    ([s, time]) => {
      const { stage, seek } = window.C41;
      seek(stage, s, time);
      stage.render();
    },
    [shot, t],
  );
  return page.locator("#stage").screenshot({ type: "png" });
}

async function main() {
  const { opts, positional } = parseArgs(process.argv.slice(2));
  const [mode = "still", shot = "establish", arg] = positional;
  const [w, h] = (opts.size || (mode === "clip" ? "1080x1920" : "1600x900")).split("x").map(Number);

  fs.mkdirSync(OUT, { recursive: true });
  const { server, port } = await serve(ROOT);
  const { browser, page, problems } = await openStage(port, w, h);

  if (mode === "still") {
    const t = Number(arg ?? 0);
    const buf = await shootFrame(page, shot, t);
    const file = path.join(OUT, `still-${shot}-${String(t).replace(".", "_")}.png`);
    fs.writeFileSync(file, buf);
    console.log("wrote", file, `${w}x${h}`);
  } else {
    const { seconds } = await page.evaluate((s) => ({ seconds: window.C41.SHOTS[s].seconds }), shot);
    const frames = Math.round(seconds * opts.fps);
    const dir = path.join(OUT, `frames-${shot}`);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < frames; i += 1) {
      const buf = await shootFrame(page, shot, (i / opts.fps));
      fs.writeFileSync(path.join(dir, `f${String(i).padStart(5, "0")}.png`), buf);
      if (i % 15 === 0) process.stdout.write(`  frame ${i}/${frames}\n`);
    }
    const mp4 = path.join(OUT, `${shot}-${w}x${h}.mp4`);
    execFileSync(
      "ffmpeg",
      ["-y", "-framerate", String(opts.fps), "-i", path.join(dir, "f%05d.png"),
       "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "17", "-preset", "slow",
       "-movflags", "+faststart", mp4],
      { stdio: ["ignore", "ignore", "pipe"] },
    );
    fs.rmSync(dir, { recursive: true, force: true });
    console.log(`\nwrote ${mp4} — ${frames} frames at ${opts.fps}fps`);
  }

  await browser.close();
  server.close();
  if (problems.length) {
    console.error("\nProblems:");
    for (const p of [...new Set(problems)]) console.error("  " + p);
    process.exit(1);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
