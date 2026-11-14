/* From the Qorpera web client, packages/web/src/ui/at-computer-motion.ts at origin/master ca95bfd99 (14 Nov 2026), with the
   types stripped by esbuild. The figures on this site act with the product's own code, so they move as they do
   in the app. Do not edit here: take the file again when the app's changes (lane: site-family, figures/). */
const LOOP_S = 40;
const STEP_HZ = 30;
const LOOK_Y = 0.2;
function random(seed) {
  let a = seed >>> 0 || 1;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const schedules = /* @__PURE__ */ new Map();
function scheduleFor(seed) {
  let schedule = schedules.get(seed);
  if (schedule) return schedule;
  const rnd = random(seed);
  const between = (a, b) => a + (b - a) * rnd();
  const gazes = [];
  let t = 0;
  let x = between(-0.1, 0.1);
  gazes.push({ at: 0, x, y: LOOK_Y, move: 0 });
  while (t < LOOP_S) {
    if (rnd() < 0.72) {
      x = between(-0.75, -0.5);
      t += between(0.22, 0.45);
      gazes.push({ at: t, x, y: LOOK_Y + between(-0.03, 0.04), move: 0.09 });
      const hops = 3 + Math.floor(rnd() * 3);
      for (let i = 0; i < hops && t < LOOP_S; i++) {
        x = Math.min(0.75, x + between(0.25, 0.4));
        t += between(0.16, 0.36);
        gazes.push({ at: t, x, y: LOOK_Y + between(-0.025, 0.025), move: 0.06 });
      }
    } else {
      x = between(-0.7, 0.7);
      t += between(0.3, 0.6);
      gazes.push({ at: t, x, y: LOOK_Y + between(-0.06, 0.07), move: 0.07 });
      t += between(0.6, 1.2);
    }
  }
  gazes.push({ at: LOOP_S, x: gazes[0].x, y: gazes[0].y, move: 0.09 });
  const blinks = [];
  for (let at = between(1.5, 3); at < LOOP_S - 1; at += between(4.5, 8.5)) blinks.push({ at, length: 0.15 });
  const leans = [];
  for (let at = between(3, 6); at < LOOP_S - 3; at += between(8, 13)) leans.push({ at, length: between(1.6, 2.4) });
  const lights = [];
  let tint = 0;
  for (let at = 0; at < LOOP_S; ) {
    if (rnd() < FLASH_SHARE) {
      lights.push({ at, tint: COOL + Math.floor(rnd() * (SCREEN_LIGHTS.length - COOL)), strength: 1 });
      at += between(0.1, 0.22);
    }
    tint = (tint + 1 + Math.floor(rnd() * (COOL - 1))) % COOL;
    lights.push({ at, tint, strength: between(0.6, 1) });
    at += between(0.25, 0.8);
  }
  schedule = { gazes, blinks, leans, lights };
  schedules.set(seed, schedule);
  return schedule;
}
const SCREEN_LIGHTS = [
  [176, 214, 255],
  [214, 234, 255],
  [150, 196, 255],
  [255, 120, 214],
  [120, 255, 176],
  [255, 206, 110]
];
const COOL = 3;
const FLASH_SHARE = 0.12;
const ease = (u) => 1 - (1 - u) ** 3;
const smooth = (u) => u * u * (3 - 2 * u);
const clamp = (u) => Math.min(1, Math.max(0, u));
function atComputerSeed(identity) {
  let seed = 2166136261;
  for (const character of identity) seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
  return seed;
}
function atComputerFrame(seconds, seed, reduced) {
  if (reduced) {
    const face2 = { x: 0, y: LOOK_Y, width: 1, height: 1, rotation: 0, alpha: 1 };
    return { key: "ac:still", face: [face2, { ...face2 }], lean: 0, from: 0, to: 0, mix: 0, strength: 1 };
  }
  const { gazes, blinks, leans, lights } = scheduleFor(seed);
  const t = (Math.floor(seconds * STEP_HZ) / STEP_HZ % LOOP_S + LOOP_S) % LOOP_S;
  let index = 0;
  while (index + 1 < gazes.length && gazes[index + 1].at <= t) index++;
  const now = gazes[index], before = gazes[Math.max(0, index - 1)];
  const u = now.move > 0 ? ease(clamp((t - now.at) / now.move)) : 1;
  const gx = before.x + (now.x - before.x) * u, gy = before.y + (now.y - before.y) * u;
  let open = 1;
  for (const blink of blinks) {
    const v = (t - blink.at) / blink.length;
    if (v >= 0 && v <= 1) open = 1 - 0.88 * Math.sin(Math.PI * v);
  }
  let lean = 0;
  for (const pulse of leans) {
    const v = (t - pulse.at) / pulse.length;
    if (v >= 0 && v <= 1) lean = smooth(clamp(v / 0.3)) * (1 - smooth(clamp((v - 0.7) / 0.3)));
  }
  let light = 0;
  while (light + 1 < lights.length && lights[light + 1].at <= t) light++;
  const shown = lights[light], previous = lights[(light + lights.length - 1) % lights.length];
  const mix = smooth(clamp((t - shown.at) / 0.08));
  const strength = previous.strength + (shown.strength - previous.strength) * mix;
  const face = { x: gx, y: gy, width: 1, height: open, rotation: 0, alpha: 1 };
  const r2 = (value) => Math.round(value * 100);
  return {
    key: `ac:${r2(gx)}:${r2(gy)}:${r2(open)}:${r2(lean)}:${previous.tint}>${shown.tint}:${r2(mix)}:${r2(strength)}`,
    face: [face, { ...face }],
    lean,
    from: previous.tint,
    to: shown.tint,
    mix,
    strength
  };
}
function atComputerLight(frame) {
  const from = SCREEN_LIGHTS[frame.from], to = SCREEN_LIGHTS[frame.to];
  return from.map((c, index) => Math.round(c + (to[index] - c) * frame.mix));
}
export {
  SCREEN_LIGHTS,
  atComputerFrame,
  atComputerLight,
  atComputerSeed
};
