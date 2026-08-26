/* =============================================================================
 * THE WHITE FLOOR — stage, cast and camera.
 *
 * One module drives both jobs: the explorable viewer a person opens in a
 * browser, and the headless renderer that turns a shot into frames. They share
 * a clock so what you orbit is exactly what gets filmed — a preview that runs
 * on different code from the render is a preview that lies.
 * ========================================================================== */

import * as THREE from "three";
import { buildStaff, gaze, CAST } from "./cast3d.mjs";
import { buildWorld, composerWall, plinth, railWalk, setLift } from "./world.mjs";

/* --- easing --------------------------------------------------------------- */
const ease = {
  linear: (t) => t,
  in: (t) => t * t * t,
  out: (t) => 1 - Math.pow(1 - t, 3),
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  /* A camera that arrives and settles reads as a camera somebody is holding. */
  settle: (t) => 1 - Math.pow(1 - t, 5),
};

const lerp = (a, b, t) => a + (b - a) * t;

/** Interpolates a keyframe track: [{ t, pos:[x,y,z], look:[x,y,z], ease }]. */
function sample(track, time) {
  if (time <= track[0].t) return track[0];
  const last = track[track.length - 1];
  if (time >= last.t) return last;
  let i = 0;
  while (i < track.length - 2 && track[i + 1].t <= time) i += 1;
  const a = track[i];
  const b = track[i + 1];
  const raw = (time - a.t) / (b.t - a.t);
  const t = (ease[b.ease] || ease.inOut)(raw);
  return {
    pos: a.pos.map((v, k) => lerp(v, b.pos[k], t)),
    look: a.look.map((v, k) => lerp(v, b.look[k], t)),
    fov: lerp(a.fov ?? 38, b.fov ?? 38, t),
  };
}

/* =============================================================================
 * THE STAGE
 * ========================================================================== */

export async function createStage({ canvas, width, height, artBase, artMap = null }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  /* No tone mapping. A filmic curve rolls 1.0 off to about 0.8, which turns the
   * one asset this brand protects hardest — a pure white ground — into grey.
   * The lights are dialled to sit just under clipping instead. */
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const { scene, floor, border, room, human } = buildWorld();
  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 400);

  /* --- set dressing ------------------------------------------------------ */
  const ids = ["folio", "brain", "pebble", "wisp", "ribbon"];

  /* Architecture is sized off the cast, not the other way round: a staff member
   * is 1 unit, so the composer is roughly four of them wide and comes up to
   * their chest. Built any larger, the characters stop being small and start
   * being lost. */
  const composer = composerWall("a small studio that makes logos", { w: 4.0, h: 0.86, d: 0.9 });
  composer.position.set(-2.9, 0, -8.4);
  scene.add(composer);

  const rail = railWalk(ids, ids.map((i) => CAST[i].tint), { len: 5.4, w: 0.8, h: 0.22 });
  rail.position.set(4.9, 0, -9.4);
  rail.rotation.y = -0.5;
  scene.add(rail);

  /* A skyline of interface receding into the fog. Nothing here is invented
   * furniture — they are cards and panels, at the scale of buildings. */
  const blocks = [
    { w: 1.9, h: 0.55, d: 1.4, x: -5.2, z: -9.6 },
    { w: 1.4, h: 1.35, d: 1.4, x: -7.4, z: -13.6 },
    { w: 2.8, h: 0.34, d: 1.8, x: 4.4, z: -13.0 },
    { w: 1.2, h: 0.95, d: 1.2, x: 8.2, z: -16.0 },
    { w: 2.2, h: 1.9, d: 2.2, x: -10.8, z: -20.5 },
    { w: 3.0, h: 2.9, d: 2.6, x: 10.6, z: -23.0 },
    { w: 2.4, h: 1.5, d: 2.0, x: -3.4, z: -25.0 },
  ];
  for (const b of blocks) {
    const p = plinth(b.w, b.h, b.d);
    p.position.set(b.x, 0, b.z);
    scene.add(p);
  }

  /* --- cast -------------------------------------------------------------- */
  const cast = {};
  for (const id of ids) {
    const c = await buildStaff(id, { artBase, artMap, height: 1 });
    scene.add(c);
    cast[id] = c;
  }

  cast.folio.position.set(-2.9, composer.userData.top, -8.1);
  cast.wisp.position.set(1.15, 0, -1.9);
  cast.brain.position.set(-5.2, blocks[0].h, -9.6);
  cast.pebble.position.set(4.3, rail.userData.top, -9.0);
  cast.ribbon.position.set(4.4, blocks[2].h, -13.0);

  /* The extruded silhouettes face +z out of the box, and +z is the glass — so
   * the whole cast already looks the way this world wants them to look, at the
   * person on the other side of it. */
  for (const id of ids) cast[id].rotation.y = 0;

  const clock = { t: 0 };
  const state = { lift: 1 };

  /* Idle life. Everything here is tiny on purpose: the world should look alive
   * when nothing is happening, not animated. */
  const phase = Object.fromEntries(ids.map((id, i) => [id, i * 1.37]));

  function update(t) {
    clock.t = t;
    for (const id of ids) {
      const c = cast[id];
      const p = phase[id];
      /* Standing characters breathe from the feet; they never bob, which would
       * lift them off whatever they are standing on. The breath rides on the
       * holder, whose origin is the feet — putting it on the inner group
       * overwrites the scale that normalises the traced mesh to 1 unit tall,
       * and the character renders at pixel size. */
      c.scale.y = 1 + Math.sin(t * 1.5 + p) * 0.012;
      c.rotation.y = Math.sin(t * 0.4 + p) * 0.07;
      /* Blink: a long hold, then one fast close. */
      const open = (t * 0.5 + p) % 1 > 0.965 ? 0.06 : 1;
      for (const eye of c.userData.inner.userData.eyes.children) {
        if (eye.userData.baseY === undefined) eye.userData.baseY = eye.scale.y;
        eye.scale.y = eye.userData.baseY * open;
      }
    }
    /* The staff watch the glass, because that is where the person is. */
    gaze(cast.folio, 0.12, 0.1);
    gaze(cast.wisp, 0.0, 0.34);
    setLift(floor, state.lift);
  }

  function render(cam = camera) {
    renderer.render(scene, cam);
  }

  function resize(w, h) {
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  /* Shots are framed against a 16:9 view. Three's fov is VERTICAL, so replaying
   * the same number in 9:16 keeps the height and throws away most of the width —
   * every composition crops in hard and the set falls out of frame. Holding the
   * horizontal field constant instead means one set of keyframes reads the same
   * on a billboard and in a story. */
  const REF_ASPECT = 16 / 9;
  function applyShot(frame) {
    camera.position.set(...frame.pos);
    camera.lookAt(new THREE.Vector3(...frame.look));
    const authored = frame.fov || 38;
    const half = (authored * Math.PI) / 360;
    const hHalf = Math.atan(Math.tan(half) * REF_ASPECT);
    const fov = camera.aspect >= REF_ASPECT
      ? authored
      : (Math.atan(Math.tan(hHalf) / camera.aspect) * 360) / Math.PI;
    if (Math.abs(camera.fov - fov) > 0.001) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }

  update(0);

  return { renderer, scene, camera, floor, border, room, human, cast, composer, rail, update, render, resize, applyShot, state, THREE };
}

/* =============================================================================
 * SHOTS
 *
 * A shot is a camera track plus a duration. Keeping them as plain data means a
 * clip can be re-cut without touching the world, and the renderer can seek to
 * any frame instead of having to play the whole thing to get there.
 * ========================================================================== */

export const SHOTS = {
  /* The flagship: starts on the floor, ends looking a person in the eye. */
  "through-the-glass": {
    title: "Through the glass",
    seconds: 9,
    note: "Starts among the staff, travels the floor, and arrives at the border with a person on the other side of it.",
    track: [
      { t: 0.0, pos: [-4.6, 0.7, -14.2], look: [-1.1, 0.9, -7.2], fov: 42 },
      { t: 3.4, pos: [-2.6, 1.0, -12.4], look: [-0.9, 0.95, -6.4], fov: 40, ease: "inOut" },
      { t: 6.2, pos: [-0.7, 1.6, -11.4], look: [0.05, 1.75, -1.0], fov: 36, ease: "inOut" },
      { t: 9.0, pos: [0.1, 1.86, -8.2], look: [0.1, 1.86, 0.0], fov: 33, ease: "settle" },
    ],
    lift: () => 1,
  },

  /* The company switching on. Nothing moves but the light. */
  "cold-start": {
    title: "Cold start",
    seconds: 6,
    note: "Opens on a floor with no light at all -- a company that has not started yet -- and brings it up.",
    track: [
      { t: 0.0, pos: [-5.2, 1.15, -12.0], look: [-1.1, 0.8, -6.6], fov: 44 },
      { t: 6.0, pos: [-3.0, 0.85, -9.6], look: [-1.1, 0.85, -6.4], fov: 41, ease: "out" },
    ],
    lift: (t) => Math.min(1, Math.max(0, (t - 0.9) / 3.2)),
  },

  /* The set, seen properly. Used for stills and for judging the environment. */
  "establish": {
    title: "Establishing",
    seconds: 12,
    note: "A slow arc across the set at working height, from the deep floor round to the border.",
    track: [
      { t: 0.0, pos: [-10.4, 2.6, -19.6], look: [-1.4, 0.9, -8.6], fov: 44 },
      { t: 6.0, pos: [-2.0, 2.35, -19.0], look: [-0.4, 0.95, -7.6], fov: 42, ease: "inOut" },
      { t: 12.0, pos: [7.2, 2.5, -17.2], look: [0.4, 1.1, -6.0], fov: 42, ease: "inOut" },
    ],
    lift: () => 1,
  },

  /* The reverse: what the border looks like from the room. */
  "from-the-room": {
    title: "From the room",
    seconds: 8,
    note: "The other side of the glass. The world is a screen on a desk, and one of the staff is standing at it.",
    track: [
      { t: 0.0, pos: [6.2, 3.4, 13.5], look: [0, 1.9, 0.0], fov: 32 },
      { t: 8.0, pos: [2.6, 2.5, 7.6], look: [0, 1.85, 0.0], fov: 30, ease: "inOut" },
    ],
    lift: () => 1,
  },
};

/** Positions the stage for a shot at time `t` and returns the camera frame. */
export function seek(stage, shotName, t) {
  const shot = SHOTS[shotName];
  stage.state.lift = shot.lift ? shot.lift(t) : 1;
  stage.update(t);
  const frame = sample(shot.track, t);
  stage.applyShot(frame);
  return frame;
}

export { ease, sample };
