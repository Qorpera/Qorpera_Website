/* =============================================================================
 * THE WHITE FLOOR, IN THREE DIMENSIONS
 *
 * Two territories, one scene, divided by a pane of glass.
 *
 *   z < 0   THE FLOOR   white, no horizon, lit from underneath. Interface is
 *                       the only architecture. The staff live here.
 *   z = 0   THE GLASS    the border. From inside it is a window; from the room
 *                       it is a screen. Neither side can cross it.
 *   z > 0   THE ROOM     warm, material, human-scaled. Everything the floor
 *                       forbids — a desk, a lamp, a person — lives here, which
 *                       is exactly why the contrast reads.
 *
 * One unit is one metre on the floor's side. A staff member is 1 unit tall; the
 * human beyond the glass is nearly thirty, because the two worlds do not share
 * a scale and that gap is the whole story.
 * ========================================================================== */

import * as THREE from "three";

export const PALETTE = {
  paper: 0xffffff,
  ink: 0x0b0b0b,
  lime: 0xc9fa2e,
  blue: 0x2d6ff2,
  mint: 0x9be9ca,
  coral: 0xff365e,
  /* The room. Deliberately none of the above — the border has to be legible
   * the instant either side is on screen. */
  wall: 0xcdb59c,
  wallDeep: 0xb59a80,
  desk: 0x8f6a45,
};

/* A warm clay rather than any particular complexion. The staff are flat brand
 * colours; giving the human one neutral material keeps the two territories
 * consistent and keeps the cast from standing for one kind of person. */
export const HUMAN_CLAY = 0xc98a6a;

/* --- geometry helpers ----------------------------------------------------- */

/** A box with properly rounded edges. Everything built on the floor is a
 *  product surface, and product surfaces in this system have a radius. */
export function roundedBox(w, h, d, r = 0.12, seg = 4) {
  const rr = Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001);
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + rr, y);
  shape.lineTo(x + w - rr, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + rr);
  shape.lineTo(x + w, y + h - rr);
  shape.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  shape.lineTo(x + rr, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - rr);
  shape.lineTo(x, y + rr);
  shape.quadraticCurveTo(x, y, x + rr, y);
  const bevel = Math.min(rr, d / 2 - 0.001);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: d - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: seg,
    curveSegments: 6,
  });
  geo.translate(0, 0, -(d - bevel * 2) / 2);
  geo.computeVertexNormals();
  return geo;
}

/** Draws into a canvas and hands back a texture. Used for anything the product
 *  actually says — typed lines, staff names, statuses. */
export function textTexture(draw, w = 1024, h = 512) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, w, h);
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/* --- the floor ------------------------------------------------------------ */

/* The pools are drawn rather than lit: real lights on a flat white plane give
 * you a hotspot with a falloff ring, and the whole point of this ground is that
 * you cannot find its edges. An additive layer just above the surface produces
 * the soft rise the brand actually uses, and separate point lights below eye
 * level do the job of tinting whatever is standing in them. */
const POOL_VERT = `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

/* Composited over the floor with ordinary alpha, NOT added to it. The ground is
 * pure white, and additive blending against white is a no-op — every pool
 * clamps and the floor stays blank. Tinting white toward the colour is also
 * what the 2D world does: soft coloured shapes at low alpha over paper. */
const POOL_FRAG = `
  precision highp float;
  varying vec2 vUv;
  uniform vec3 uColors[4];
  uniform vec3 uPools[4];   // x, y (plane space, -1..1), radius
  uniform float uWeights[4];
  uniform float uLift;
  void main() {
    vec3 col = vec3(0.0);
    float a = 0.0;
    for (int i = 0; i < 4; i++) {
      vec2 d = (vUv * 2.0 - 1.0) - uPools[i].xy;
      float r = max(uPools[i].z, 0.0001);
      // smootherstep falloff: no visible ring, no hard centre
      float t = clamp(1.0 - length(d) / r, 0.0, 1.0);
      t = t * t * t * (t * (t * 6.0 - 15.0) + 10.0) * uWeights[i];
      col += uColors[i] * t;
      a += t;
    }
    if (a > 0.0001) col /= a;
    float edge = 1.0 - smoothstep(0.55, 1.0, length(vUv * 2.0 - 1.0));
    gl_FragColor = vec4(col, clamp(a, 0.0, 1.0) * uLift * edge);
  }
`;

export function buildFloor({ size = 260, pools } = {}) {
  const group = new THREE.Group();
  group.name = "floor";

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size),
    new THREE.MeshStandardMaterial({ color: PALETTE.paper, roughness: 0.94, metalness: 0 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  group.add(ground);

  /* Kept low. A floor plane seen at a grazing angle compresses every circular
   * pool into a horizontal band, so intensities that look right from overhead
   * come out as a spectrum stripe across the horizon. These are tuned for the
   * angle the world is actually shot from — camera height around one unit. */
  const rig = pools || [
    { color: PALETTE.lime, x: -0.58, y: 0.24, r: 0.72, i: 0.34 },
    { color: PALETTE.blue, x: -0.12, y: -0.06, r: 0.6, i: 0.1 },
    { color: PALETTE.mint, x: 0.46, y: 0.2, r: 0.68, i: 0.3 },
    { color: PALETTE.coral, x: 0.72, y: -0.2, r: 0.38, i: 0.1 },
  ];

  const mat = new THREE.ShaderMaterial({
    vertexShader: POOL_VERT,
    fragmentShader: POOL_FRAG,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uLift: { value: 1 },
      uColors: { value: rig.map((p) => new THREE.Color(p.color)) },
      uWeights: { value: rig.map((p) => p.i) },
      uPools: { value: rig.map((p) => new THREE.Vector3(p.x, p.y, p.r)) },
    },
  });
  /* The glow lives on its own, smaller plane centred on the set. Stretching it
   * across the whole 260-unit ground puts every pool tens of units wide and the
   * colour reads as a faint haze on the horizon instead of light underfoot. */
  const glowSpan = 86;
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(glowSpan, glowSpan), mat);
  glow.rotation.x = -Math.PI / 2;
  glow.position.set(0, 0.004, -16);
  glow.renderOrder = 0;
  group.add(glow);

  /* The lights that actually reach the cast. Underlighting is the signature of
   * this world: everything standing on the floor is tinted from below. */
  const lights = [];
  for (const p of rig) {
    const l = new THREE.PointLight(p.color, p.i * 9, glowSpan * 0.8, 2);
    l.position.set((p.x * glowSpan) / 2, 0.3, -16 - (p.y * glowSpan) / 2);
    group.add(l);
    lights.push(l);
  }

  group.userData = { ground, glow, mat, lights, rig, size, glowSpan };
  return group;
}

/** Sets how switched-on the company is, 0..1. A floor at 0 has not started. */
export function setLift(floor, lift) {
  floor.userData.mat.uniforms.uLift.value = lift;
  floor.userData.lights.forEach((l, i) => {
    l.intensity = floor.userData.rig[i].i * 9 * lift;
  });
}

/* --- interface architecture ----------------------------------------------- */

const WHITE_SURFACE = () =>
  new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72, metalness: 0 });

/* A slab occludes the light coming up through the floor, so the ground beneath
 * it goes quiet. That is the only shadow this world has — there is no key light
 * underneath to cast one. */
function occlusion(w, d, strength = 0.5) {
  const tex = textTexture(
    (ctx, cw, ch) => {
      const g = ctx.createRadialGradient(cw / 2, ch / 2, 0, cw / 2, ch / 2, cw / 2);
      g.addColorStop(0, `rgba(11,11,11,${strength})`);
      g.addColorStop(0.55, `rgba(11,11,11,${strength * 0.42})`);
      g.addColorStop(1, "rgba(11,11,11,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, cw, ch);
    },
    256,
    256,
  );
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 2.1, d * 2.1),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.9 }),
  );
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.008;
  m.renderOrder = 1;
  return m;
}

/** A plinth: the generic surface a character can be put on. */
export function plinth(w, h, d, { radius = 0.14 } = {}) {
  const g = new THREE.Group();
  const mesh = new THREE.Mesh(roundedBox(w, h, d, radius), WHITE_SURFACE());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = h / 2;
  g.add(mesh);
  g.add(occlusion(w, d, 0.42));
  g.userData = { top: h, w, d };
  return g;
}

/**
 * The composer, as architecture. On the floor it is not a card any more — it is
 * a long low wall with a lit face, and its top edge is the ledge the whole
 * brand stands on.
 */
export function composerWall(text, { w = 7.2, h = 2.0, d = 1.5 } = {}) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(roundedBox(w, h, d, 0.22), WHITE_SURFACE());
  body.castShadow = true;
  body.receiveShadow = true;
  body.position.y = h / 2;
  g.add(body);

  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 0.9, h * 0.62),
    new THREE.MeshBasicMaterial({
      map: textTexture(
        (ctx, cw, ch) => {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, cw, ch);
          ctx.fillStyle = "#0b0b0b";
          ctx.font = `500 ${Math.round(ch * 0.2)}px "Geist Variable", system-ui, sans-serif`;
          ctx.textBaseline = "middle";
          ctx.fillText(text, cw * 0.06, ch * 0.34);
          ctx.fillStyle = "#f1f2f4";
          roundRect(ctx, cw * 0.06, ch * 0.6, cw * 0.1, ch * 0.16, ch * 0.05);
          ctx.fill();
          roundRect(ctx, cw * 0.19, ch * 0.6, cw * 0.16, ch * 0.16, ch * 0.05);
          ctx.fill();
          ctx.fillStyle = "#0b0b0b";
          roundRect(ctx, cw * 0.82, ch * 0.58, cw * 0.12, ch * 0.2, ch * 0.06);
          ctx.fill();
        },
        1024,
        420,
      ),
      toneMapped: false,
    }),
  );
  face.position.set(0, h * 0.54, d / 2 + 0.012);
  g.add(face);
  g.add(occlusion(w, d, 0.5));
  g.userData = { top: h, w, d };
  return g;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** The staff rail, as a walkway: a long low bar with the cast's colours on it. */
export function railWalk(ids, tints, { len = 12, w = 1.5, h = 0.42 } = {}) {
  const g = new THREE.Group();
  const bar = new THREE.Mesh(roundedBox(len, w, h, 0.12), WHITE_SURFACE());
  bar.rotation.x = -Math.PI / 2;
  bar.position.y = h / 2;
  bar.castShadow = true;
  bar.receiveShadow = true;
  g.add(bar);
  ids.forEach((id, i) => {
    const dot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.19, 0.02, 24),
      new THREE.MeshBasicMaterial({ color: tints[i] }),
    );
    dot.position.set(-len / 2 + 0.9 + (i * (len - 1.8)) / Math.max(1, ids.length - 1), h + 0.012, 0);
    g.add(dot);
  });
  g.add(occlusion(len, w, 0.32));
  g.userData = { top: h, w: len, d: w };
  return g;
}

/* --- the border ----------------------------------------------------------- */

/**
 * The glass. From the floor's side it is a window with a warm room beyond it;
 * from the room's side it is a monitor. It is the same object either way, which
 * is the point — neither territory owns it.
 */
export function glass({ w = 6.4, h = 3.6, y = 0.02 } = {}) {
  const g = new THREE.Group();
  g.name = "glass";

  /* The bezel has to be a frame with a hole in it, not a slab. Extruding a
   * filled rectangle here walls the two territories off from each other — the
   * room renders perfectly and the camera never sees a pixel of it. */
  const b = 0.3;
  const outline = new THREE.Shape();
  const ow = w + b * 2;
  const oh = h + b * 2;
  const rr = 0.16;
  outline.moveTo(-ow / 2 + rr, -oh / 2);
  outline.lineTo(ow / 2 - rr, -oh / 2);
  outline.quadraticCurveTo(ow / 2, -oh / 2, ow / 2, -oh / 2 + rr);
  outline.lineTo(ow / 2, oh / 2 - rr);
  outline.quadraticCurveTo(ow / 2, oh / 2, ow / 2 - rr, oh / 2);
  outline.lineTo(-ow / 2 + rr, oh / 2);
  outline.quadraticCurveTo(-ow / 2, oh / 2, -ow / 2, oh / 2 - rr);
  outline.lineTo(-ow / 2, -oh / 2 + rr);
  outline.quadraticCurveTo(-ow / 2, -oh / 2, -ow / 2 + rr, -oh / 2);

  const hole = new THREE.Path();
  hole.moveTo(-w / 2, -h / 2);
  hole.lineTo(-w / 2, h / 2);
  hole.lineTo(w / 2, h / 2);
  hole.lineTo(w / 2, -h / 2);
  hole.closePath();
  outline.holes.push(hole);

  const bezel = new THREE.Mesh(
    new THREE.ExtrudeGeometry(outline, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3, curveSegments: 6 }),
    new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.42, metalness: 0.12 }),
  );
  bezel.position.set(0, y + h / 2, -0.11);
  bezel.castShadow = true;
  g.add(bezel);

  /* A stand, so from the room's side the border is obviously a monitor. */
  const neck = new THREE.Mesh(
    roundedBox(0.5, 0.62, 0.22, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.5 }),
  );
  neck.position.set(0, y - 0.28, 0.16);
  g.add(neck);

  /* The border is a wall, not a picture hung in mid-air. Without something
   * opaque filling the rest of the plane, the room and the person in it are
   * plainly visible above and beside the frame, and the two territories stop
   * being separate places. The wall is pure white and sits in the same fog as
   * everything else, so on the floor's side it is invisible — it does nothing
   * but stop the room. */
  const W = 300;
  const H = 200;
  const wall = new THREE.Shape();
  wall.moveTo(-W / 2, -0.2);
  wall.lineTo(W / 2, -0.2);
  wall.lineTo(W / 2, H);
  wall.lineTo(-W / 2, H);
  wall.closePath();
  const opening = new THREE.Path();
  opening.moveTo(-w / 2, y);
  opening.lineTo(-w / 2, y + h);
  opening.lineTo(w / 2, y + h);
  opening.lineTo(w / 2, y);
  opening.closePath();
  wall.holes.push(opening);
  const mask = new THREE.Mesh(
    new THREE.ShapeGeometry(wall),
    new THREE.MeshBasicMaterial({ color: PALETTE.paper, fog: true, side: THREE.DoubleSide }),
  );
  mask.position.z = -0.001;
  g.add(mask);
  g.userData.mask = mask;

  /* A faint sheen so the pane is legible as glass when nothing is behind it. */
  const sheen = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({
      map: textTexture((ctx, cw, ch) => {
        const grad = ctx.createLinearGradient(0, 0, cw, ch);
        grad.addColorStop(0, "rgba(255,255,255,0.20)");
        grad.addColorStop(0.42, "rgba(255,255,255,0.03)");
        grad.addColorStop(1, "rgba(255,255,255,0.12)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cw, ch);
      }, 512, 288),
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
    }),
  );
  sheen.position.set(0, y + h / 2, 0.185);
  sheen.renderOrder = 8;
  g.add(sheen);

  g.userData = { w, h, y, bezel, sheen };
  return g;
}

/* --- the room ------------------------------------------------------------- */

/** The other side. Warm, material, and full of everything the floor forbids. */
/* The glass opening is 6.4 units wide and stands for a real monitor about half
 * a metre across, so one real metre is roughly twelve units on this side. Every
 * number below is derived from that, which is what keeps a seated person the
 * right size in the window instead of a guess that has to be re-tuned per shot. */
export const UNITS_PER_METRE = 12;

export function buildRoom({ depth = 34, width = 58, height = 34 } = {}) {
  const g = new THREE.Group();
  g.name = "room";

  const wallMat = new THREE.MeshStandardMaterial({ color: PALETTE.wall, roughness: 0.96 });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(width, height), wallMat);
  back.position.set(0, height / 2 - 9, depth);
  back.rotation.y = Math.PI;
  back.receiveShadow = true;
  g.add(back);

  const side = new THREE.Mesh(
    new THREE.PlaneGeometry(depth, height),
    new THREE.MeshStandardMaterial({ color: PALETTE.wallDeep, roughness: 0.96 }),
  );
  side.position.set(-width / 2, height / 2 - 9, depth / 2);
  side.rotation.y = Math.PI / 2;
  g.add(side);

  /* The desk the monitor stands on. Its top sits just under the border, so the
   * glass reads as an object resting on a surface from both sides. */
  const desk = new THREE.Mesh(
    roundedBox(width * 0.86, depth * 0.8, 0.55, 0.16),
    new THREE.MeshStandardMaterial({ color: PALETTE.desk, roughness: 0.68 }),
  );
  desk.rotation.x = -Math.PI / 2;
  desk.position.set(0, -0.62, depth * 0.3);
  desk.receiveShadow = true;
  g.add(desk);

  /* A warm lamp off to one side. It is what makes the room read as evening and
   * the floor read as daylight, in one frame, with no copy. */
  const lamp = new THREE.PointLight(0xffb066, 420, 70, 2);
  lamp.position.set(-11, 9, depth * 0.55);
  g.add(lamp);

  const fill = new THREE.PointLight(0xffd9b0, 150, 80, 2);
  fill.position.set(10, 4, depth * 0.8);
  g.add(fill);

  g.add(new THREE.HemisphereLight(0xffe6cc, 0x8a6a4a, 0.45));

  g.userData = { depth, width, height, lamp, fill, desk };
  return g;
}

/**
 * A person, at the scale the floor sees them: enormous, warm, and made of the
 * same soft rounded volumes the staff are. They get eyes and nothing else —
 * the cast's own grammar — so the two territories read as one drawing even
 * though nothing else about them matches.
 */
export function buildHuman({ height = 20 } = {}) {
  const g = new THREE.Group();
  g.name = "human";
  const skin = new THREE.MeshStandardMaterial({ color: HUMAN_CLAY, roughness: 0.78 });
  const cloth = new THREE.MeshStandardMaterial({ color: 0x6d7480, roughness: 0.92 });

  const headR = height * 0.135;
  const head = new THREE.Mesh(new THREE.SphereGeometry(headR, 40, 32), skin);
  head.scale.set(0.94, 1.12, 0.92);
  head.position.y = height * 0.86;
  head.castShadow = true;
  g.add(head);

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x2a1d16 });
  const eyes = new THREE.Group();
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.CircleGeometry(headR * 0.115, 22), eyeMat);
    eye.scale.set(1, 1.45, 1);
    eye.position.set(sx * headR * 0.33, height * 0.875, headR * 0.88);
    eyes.add(eye);
  }
  g.add(eyes);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(headR * 0.42, headR * 0.5, height * 0.07, 20), skin);
  neck.position.y = height * 0.755;
  g.add(neck);

  const torso = new THREE.Mesh(roundedBox(height * 0.42, height * 0.44, height * 0.26, height * 0.1), cloth);
  torso.position.y = height * 0.52;
  torso.castShadow = true;
  g.add(torso);

  const shoulders = new THREE.Mesh(new THREE.CapsuleGeometry(height * 0.075, height * 0.32, 8, 20), cloth);
  shoulders.rotation.z = Math.PI / 2;
  shoulders.position.y = height * 0.71;
  g.add(shoulders);

  /* One arm, because one hand reaching the glass is the whole gesture. */
  const arm = new THREE.Group();
  const upper = new THREE.Mesh(new THREE.CapsuleGeometry(height * 0.052, height * 0.2, 8, 18), cloth);
  upper.position.y = -height * 0.12;
  arm.add(upper);
  const fore = new THREE.Group();
  const lower = new THREE.Mesh(new THREE.CapsuleGeometry(height * 0.045, height * 0.19, 8, 18), skin);
  lower.position.y = -height * 0.115;
  fore.add(lower);
  const hand = new THREE.Mesh(roundedBox(height * 0.1, height * 0.13, height * 0.045, height * 0.02), skin);
  hand.position.y = -height * 0.245;
  fore.add(hand);
  fore.position.y = -height * 0.235;
  arm.add(fore);
  arm.position.set(-height * 0.2, height * 0.7, height * 0.02);
  arm.rotation.z = -0.34;
  g.add(arm);

  g.userData = { head, eyes, arm, fore, hand, height };
  return g;
}

/* --- assembling the scene -------------------------------------------------- */

/**
 * Builds the whole thing. The floor sits at negative z, the glass at zero, the
 * room beyond it — so a camera dolly along +z travels from one world into the
 * other without a cut.
 */
export function buildWorld() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(PALETTE.paper);
  /* Fog is what removes the horizon. Without it the ground plane ends in a
   * visible line and the floor stops being infinite. */
  scene.fog = new THREE.Fog(PALETTE.paper, 13, 52);

  const floor = buildFloor();
  scene.add(floor);

  /* Key light from above and slightly front, soft. Nothing in this world is
   * lit dramatically — the drama is all in the underlight. */
  const key = new THREE.DirectionalLight(0xffffff, 1.05);
  key.position.set(-7, 14, -4);
  key.target.position.set(0, 0, -9);
  scene.add(key.target);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 46;
  key.shadow.camera.left = -18;
  key.shadow.camera.right = 18;
  key.shadow.camera.top = 18;
  key.shadow.camera.bottom = -18;
  key.shadow.bias = -0.0009;
  key.shadow.normalBias = 0.02;
  scene.add(key);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xeef0f3, 1.0));
  scene.add(new THREE.AmbientLight(0xffffff, 0.3));

  const border = glass();
  scene.add(border);

  const room = buildRoom();
  scene.add(room);

  /* Seated, so their eyes land in the window rather than their belt. The whole
   * figure is pushed down until the head sits at the border's centre height. */
  const human = buildHuman();
  human.position.set(1.1, -15.4, 11.5);
  /* Turned to face the border. The figure is built looking down +z like
   * everything else, and +z from the room points away from the glass — left
   * alone, every shot through the window is the back of somebody's head. */
  human.rotation.y = Math.PI - 0.14;
  room.add(human);

  return { scene, floor, border, room, human, key };
}
