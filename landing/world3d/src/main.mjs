/* Entry point for the explorable viewer. The headless renderer imports the
 * same stage module and drives it frame by frame instead. */

import { createStage, SHOTS, seek } from "./app.mjs";

const canvas = document.getElementById("stage");
const ui = document.getElementById("ui");

const stage = await createStage({
  canvas,
  width: window.innerWidth,
  height: window.innerHeight,
  artBase: "../public/creatures",
});

/* Exposed so the renderer — and anyone poking at the console — can drive the
 * world deterministically rather than waiting on the animation loop. */
window.C41 = { stage, SHOTS, seek, ready: true };

let shot = "establish";
let playing = true;
let t = 0;
let last = performance.now();

for (const [name, s] of Object.entries(SHOTS)) {
  const b = document.createElement("button");
  b.textContent = s.title;
  b.setAttribute("aria-pressed", String(name === shot));
  b.addEventListener("click", () => {
    shot = name;
    t = 0;
    playing = true;
    for (const other of ui.children) other.setAttribute("aria-pressed", String(other === b));
  });
  ui.append(b);
}

addEventListener("resize", () => stage.resize(window.innerWidth, window.innerHeight));

function frame(now) {
  requestAnimationFrame(frame);
  /* The headless renderer drives the stage itself. If this loop keeps running
   * it re-seeks and re-renders between the renderer's seek and its screenshot,
   * and every captured frame is whatever the viewer happened to be playing —
   * which looks like a plausible render and is silently the wrong shot. */
  if (window.__c41Manual) return;
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (playing) {
    t += dt;
    if (t > SHOTS[shot].seconds) t = 0;
  }
  seek(stage, shot, t);
  stage.render();
}
requestAnimationFrame(frame);
