#!/usr/bin/env node
// Bodies without eyes for the figures on the page (public/cast/<id>-body.webp).
// site.js draws the eyes itself, so they can glance and blink.
//
// Made with the product's own avatar-appearance.js, the same way public/cast/*.png
// were: the body is recoloured as before, and the face (a soft patch around each eye,
// from motion-model.js) comes from the figure's blank face plate, matched to the
// body's light. 384 px WebP.
//
// Needs Google Chrome and the page being served (any server that answers
// /avatars/* and /privatliv from this folder, e.g. `npm run dev`):
//   node scripts/make-cast-bodies.mjs http://localhost:5173 public/cast
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const [origin, outDir] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const port = 9400 + Math.floor(Math.random() * 400);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cast-bodies-"));
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, "--no-first-run", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 60 && !ws; i++) {
  try { const t = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); const p = t.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
  if (!ws) await sleep(200);
}
if (!ws) { chrome.kill(); fs.rmSync(dir, { recursive: true, force: true }); throw new Error("Chrome did not start"); }
try {
  await new Promise((ok, fail) => { ws.addEventListener("open", ok); ws.addEventListener("error", () => fail(new Error("Chrome's debugging socket did not open"))); });
} catch (e) { chrome.kill(); fs.rmSync(dir, { recursive: true, force: true }); throw e; }
let id = 0; const pending = new Map();
ws.addEventListener("message", (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Page.enable"); await send("Runtime.enable");
await send("Page.navigate", { url: `${origin}/privatliv` });
await sleep(1200);
const want = { crown: "#fcb51b", rocket: "#2047bd", flame: "#ff365e", acorn: "#00c878", planet: "#312f2d", heart: "#00bfb3" };
const expr = `(async () => {
  const load = (src) => new Promise((ok, fail) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = fail; document.head.append(s); });
  await load("/avatars/motion-model.js"); await load("/avatars/avatar-appearance.js");
  const img = (src) => new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = src; });
  const A = window.QORPERA_AVATAR_APPEARANCE, want = ${JSON.stringify(want)}, out = {};
  const M = window.QORPERA_MOTION_MODEL;
  for (const [id, value] of Object.entries(want)) {
    A.prepare(id, await img("/avatars/" + id + ".png"));
    A.prepare(id + "-face", await img("/avatars/" + id + "-face-plate.png"));
    // The body keeps its own silhouette and edge; only the face (around the eyes) comes from the blank plate.
    const body = await img(A.source(id, value)), plate = await img(A.source(id + "-face", value));
    const N = 512, u = N / 100;
    const face = document.createElement("canvas"); face.width = face.height = N;
    const f = face.getContext("2d"); f.drawImage(plate, 0, 0, N, N);
    const mask = document.createElement("canvas"); mask.width = mask.height = N;
    const m = mask.getContext("2d"); m.filter = "blur(" + (1.1 * u) + "px)"; m.fillStyle = "#000";
    for (const e of M.faces[id]) {
      const w = (e.width + 7) * u, h = (e.height + 7) * u;
      m.save(); m.translate(e.x * u, e.y * u); m.rotate(e.rotation * Math.PI / 180);
      m.beginPath(); m.roundRect(-w / 2, -h / 2, w, h, w / 2); m.fill(); m.restore();
    }
    f.globalCompositeOperation = "destination-in"; f.drawImage(mask, 0, 0);
    const full = document.createElement("canvas"); full.width = full.height = N;
    const g = full.getContext("2d"); g.drawImage(body, 0, 0, N, N); g.drawImage(face, 0, 0);
    const c = document.createElement("canvas"); c.width = c.height = 384;
    const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(full, 0, 0, 384, 384);
    out[id] = c.toDataURL("image/webp", .92);
  }
  return JSON.stringify(out);
})()`;
const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
if (!r.result?.result?.value) { console.error("failed", JSON.stringify(r).slice(0, 800)); process.exitCode = 1; } else {
  for (const [name, url] of Object.entries(JSON.parse(r.result.result.value))) {
    const buf = Buffer.from(url.split(",")[1], "base64");
    fs.writeFileSync(path.join(outDir, `${name}-body.webp`), buf);
    console.log(`${name}-body.webp`, buf.length);
  }
}
ws.close(); chrome.kill(); await new Promise((r2) => chrome.once("exit", r2)); try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
