/* Entry point for the standalone build: the same world, with the cast art
 * inlined and a small caption rail, so the whole thing is one shareable file
 * with no server behind it. */

import { createStage, SHOTS, seek } from "./app.mjs";
import { CAST_ART } from "./cast-art.generated.mjs";

const canvas = document.getElementById("stage");
const ui = document.getElementById("ui");
const caption = document.getElementById("caption");
const loading = document.getElementById("loading");

const stage = await createStage({
  canvas,
  width: canvas.clientWidth || window.innerWidth,
  height: canvas.clientHeight || window.innerHeight,
  artMap: CAST_ART,
});

window.C41 = { stage, SHOTS, seek, ready: true };
if (loading) loading.remove();

let shot = "establish";
let t = 0;
let last = performance.now();
let scrub = null;

function setShot(name) {
  shot = name;
  t = 0;
  scrub = null;
  caption.textContent = SHOTS[name].note;
  for (const b of ui.children) b.setAttribute("aria-pressed", String(b.dataset.shot === name));
}

for (const [name, s] of Object.entries(SHOTS)) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = s.title;
  b.dataset.shot = name;
  b.addEventListener("click", () => setShot(name));
  ui.append(b);
}
setShot(shot);

/* Drag to scrub. The shots are keyframed data, so any time can be shown
 * directly — there is nothing to play through to get to a frame. */
let dragging = false;
let dragX = 0;
let dragT = 0;
canvas.addEventListener("pointerdown", (e) => {
  dragging = true;
  dragX = e.clientX;
  dragT = t;
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  const span = SHOTS[shot].seconds;
  scrub = Math.max(0, Math.min(span, dragT - ((e.clientX - dragX) / canvas.clientWidth) * span * 1.4));
});
canvas.addEventListener("pointerup", () => { dragging = false; });

function fit() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (w && h) stage.resize(w, h);
}
addEventListener("resize", fit);
fit();

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (scrub === null) {
    t += dt;
    if (t > SHOTS[shot].seconds) t = 0;
  } else {
    t = scrub;
  }
  seek(stage, shot, t);
  stage.render();
}
requestAnimationFrame(frame);
