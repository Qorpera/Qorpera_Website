/* =============================================================================
 * THE CAST, IN THREE DIMENSIONS
 *
 * The seven staff already exist as normalised silhouettes. Rather than model
 * them again by hand — which would put the 3D cast on a drift course with the
 * app and the site the moment either is touched — each character is traced out
 * of its own alpha channel and extruded into a rounded volume.
 *
 * The result is the exact silhouette a person already knows, given thickness
 * and a soft bevel: a flat drawing turned into a solid object, which is the
 * same move the brand makes everywhere else.
 * ========================================================================== */

import * as THREE from "three";

/* Eye geometry, verbatim from ../src/creature-data.js. In the 0..100 glyph
 * space the art is normalised into, y measured down from the top. */
export const EYES = {
  pebble: { x1: 38.98, y1: 31.64, x2: 57.87, y2: 29.54, r1: -8, r2: -8, w: 4.2, h: 7.87 },
  folio: { x1: 40.25, y1: 45.41, x2: 55.97, y2: 48.28, r1: 6, r2: 6, w: 5.74, h: 9.18 },
  brain: { x1: 54.86, y1: 34.87, x2: 67.29, y2: 31.63, r1: -8, r2: -8, w: 5.4, h: 9.72 },
  wisp: { x1: 40.17, y1: 44.54, x2: 62.02, y2: 47.81, r1: 10, r2: 10, w: 4.37, h: 8.74 },
  halo: { x1: 43.45, y1: 51.01, x2: 55.54, y2: 53.02, r1: -8, r2: -8, w: 3.53, h: 6.05 },
  ribbon: { x1: 36.35, y1: 39.27, x2: 50.49, y2: 35.86, r1: -8, r2: -8, w: 3.9, h: 7.8 },
  bloom: { x1: 41.13, y1: 46.67, x2: 56.1, y2: 45.56, r1: -8, r2: -8, w: 4.44, h: 8.87 },
};

export const CAST = {
  folio: { name: "Folio", tint: 0x1684ff, role: "Product manager" },
  wisp: { name: "Wisp", tint: 0xff365e, role: "Software developer" },
  brain: { name: "Brain", tint: 0x8a4dff, role: "Agent manager" },
  pebble: { name: "Pebble", tint: 0x00c878, role: "Financial officer" },
  ribbon: { name: "Ribbon", tint: 0xff2994, role: "Product designer" },
  halo: { name: "Halo", tint: 0xff642e, role: "Legal" },
  bloom: { name: "Bloom", tint: 0x00bfb3, role: "Marketing" },
};

export const CAST_IDS = Object.keys(CAST);

/* --- silhouette tracing --------------------------------------------------- */

/** Reads one creature PNG into a binary occupancy grid. */
async function alphaGrid(url) {
  const img = new Image();
  img.src = url;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.width;
  c.height = img.height;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const { data } = ctx.getImageData(0, 0, c.width, c.height);
  const grid = new Uint8Array(c.width * c.height);
  for (let i = 0; i < grid.length; i += 1) grid[i] = data[i * 4 + 3] > 128 ? 1 : 0;
  return { grid, w: c.width, h: c.height };
}

/* Moore-neighbour boundary tracing. Walks the outside of the blob one pixel at
 * a time and returns the closed loop. The art is a single solid shape per
 * character, so one outer contour is the whole silhouette. */
function traceContour({ grid, w, h }) {
  const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : grid[y * w + x]);
  let start = null;
  for (let y = 0; y < h && !start; y += 1) {
    for (let x = 0; x < w; x += 1) {
      if (at(x, y)) {
        start = [x, y];
        break;
      }
    }
  }
  if (!start) throw new Error("empty silhouette");

  /* Clockwise in image space, where y counts down. */
  const N = [
    [1, 0], [1, 1], [0, 1], [-1, 1],
    [-1, 0], [-1, -1], [0, -1], [1, -1],
  ];
  const pts = [];
  let [cx, cy] = start;
  /* Moore tracing walks the boundary by searching the eight neighbours in a
   * fixed rotation, beginning at the one just past the pixel we arrived from.
   * `back` is that arrival neighbour's index — tracking the direction of travel
   * instead puts the search start half a turn out, and the walk folds back onto
   * its own start after three pixels. Rows are scanned left to right, so the
   * pixel west of the start is background and is the correct first backtrack. */
  let back = 4;
  const guard = w * h * 4;
  for (let step = 0; step < guard; step += 1) {
    pts.push([cx, cy]);
    let found = false;
    for (let i = 1; i <= 8; i += 1) {
      const d = (back + i) % 8;
      const nx = cx + N[d][0];
      const ny = cy + N[d][1];
      if (at(nx, ny)) {
        back = (d + 4) % 8; // from the new pixel, this points back at the old one
        cx = nx;
        cy = ny;
        found = true;
        break;
      }
    }
    if (!found) break;
    if (cx === start[0] && cy === start[1]) break;
  }
  return pts;
}

/** Ramer–Douglas–Peucker. The raw trace is one point per pixel; extruding that
 * makes a mesh with tens of thousands of triangles and a visibly stepped edge. */
function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = 1;
  keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = pts[a];
    const [bx, by] = pts[b];
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy) || 1;
    let worst = -1;
    let worstD = tol;
    for (let i = a + 1; i < b; i += 1) {
      const d = Math.abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / len;
      if (d > worstD) {
        worstD = d;
        worst = i;
      }
    }
    if (worst > 0) {
      keep[worst] = 1;
      stack.push([a, worst], [worst, b]);
    }
  }
  return pts.filter((_, i) => keep[i]);
}

/* Chaikin corner cutting. The silhouettes are soft, hand-drawn forms; a
 * polygon straight off the pixel grid extrudes into something faceted and
 * hard, which is the wrong material for this cast entirely. */
function smooth(pts, passes = 2) {
  let out = pts;
  for (let p = 0; p < passes; p += 1) {
    const next = [];
    for (let i = 0; i < out.length; i += 1) {
      const a = out[i];
      const b = out[(i + 1) % out.length];
      next.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25]);
      next.push([a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
    }
    out = next;
  }
  return out;
}

/* --- building a character ------------------------------------------------- */

const cache = new Map();

/**
 * Builds one staff member as a THREE.Group, standing on the floor with its
 * feet at y=0 and facing +z. `height` is in world units (1 unit = 1 metre).
 */
export async function buildStaff(id, { artBase = "../public/creatures", artMap = null, height = 1 } = {}) {
  /* artMap lets a standalone build hand in inlined data URIs instead of paths. */
  const url = (artMap && artMap[id]) || `${artBase}/${id}.png`;
  if (!cache.has(id)) cache.set(id, traceStaff(url));
  const traced = await cache.get(id);
  const { shape, bounds, size } = traced;

  const depth = Math.min(bounds.w, bounds.h) * 0.42;
  const bevel = depth * 0.34;
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: depth - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 5,
    curveSegments: 2,
  });
  /* Extrude runs along +z from the shape plane; centre it so the character has
   * no thickness bias when it turns. */
  geo.translate(0, 0, -(depth - bevel * 2) / 2);
  geo.computeVertexNormals();

  const c = CAST[id];
  const body = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({ color: c.tint, roughness: 0.62, metalness: 0, envMapIntensity: 0.4 }),
  );
  body.castShadow = true;
  body.receiveShadow = true;

  const group = new THREE.Group();
  group.name = id;
  group.add(body);

  /* Eyes sit proud of the front face so they stay readable when the character
   * turns away from the key light. They are their own group so a shot can
   * point them at whatever the character is watching. */
  const eyes = new THREE.Group();
  const e = EYES[id];
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const front = depth / 2 - bevel * 0.42;
  /* The eye table is in the art's normalised 0..100 box, which fills the whole
   * canvas — so it maps through the image dimensions, not the silhouette's
   * bounding box, and y counts down from the top while the traced shape has
   * already been flipped to count up. */
  const pairs = [
    [e.x1, e.y1, e.r1],
    [e.x2, e.y2, e.r2],
  ];
  for (const [ex, ey, er] of pairs) {
    const eye = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), eyeMat);
    eye.scale.set((e.w / 100) * bounds.pw, (e.h / 100) * bounds.ph, 1);
    eye.rotation.z = (-er * Math.PI) / 180;
    eye.position.set((ex / 100) * bounds.pw, bounds.ph - (ey / 100) * bounds.ph, front);
    eye.userData.rest = eye.position.clone();
    eyes.add(eye);
  }
  group.add(eyes);
  group.userData.eyes = eyes;
  group.userData.front = front;
  group.userData.bounds = bounds;

  /* Normalise so `height` is the character's real standing height and its feet
   * are on the ground. */
  const s = height / bounds.h;
  group.scale.setScalar(s);
  const holder = new THREE.Group();
  holder.name = `${id}-holder`;
  group.position.y = -bounds.cy * s + height / 2;
  group.position.x = -bounds.cx * s;
  holder.add(group);
  holder.userData = { id, height, inner: group, eyes, tint: c.tint, name: c.name };
  return holder;
}

/**
 * Slides both pupils toward whatever the character is watching, in eye-widths.
 * The gaze is the shot's pointer — the staff never speak, so where they look is
 * the only way they direct attention.
 */
export function gaze(holder, x = 0, y = 0) {
  const eyes = holder.userData.inner.userData.eyes;
  for (const eye of eyes.children) {
    eye.position.x = eye.userData.rest.x + x * eye.scale.x;
    eye.position.y = eye.userData.rest.y + y * eye.scale.y;
  }
}

/** Traces one PNG into a centred THREE.Shape plus its metrics. */
async function traceStaff(url) {
  const img = await alphaGrid(url);
  const raw = traceContour(img);
  const simplified = simplify(raw, 1.1);
  const soft = smooth(simplified, 2);

  /* Flip y: image space runs down, world space runs up. */
  const pts = soft.map(([x, y]) => [x, img.h - y]);
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (const [x, y] of pts) {
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }

  /* A collapsed trace still extrudes, still renders and still screenshots — it
   * just produces an invisible character. Fail loudly instead. */
  const span = Math.min(x1 - x0, y1 - y0);
  if (pts.length < 64 || span < img.w * 0.15) {
    throw new Error(`traced silhouette is degenerate for ${url}: ${pts.length} points, span ${span.toFixed(1)}px`);
  }

  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i += 1) shape.lineTo(pts[i][0], pts[i][1]);
  shape.closePath();

  return {
    shape,
    size: 1,
    bounds: {
      x0, x1, y0, y1,
      w: x1 - x0,
      h: y1 - y0,
      cx: (x0 + x1) / 2,
      cy: (y0 + y1) / 2,
      /* The art is normalised into a 0..100 box that fills the canvas, so the
       * eye table's coordinates map through the full image, not the bbox. */
      pw: img.w,
      ph: img.h,
    },
  };
}
