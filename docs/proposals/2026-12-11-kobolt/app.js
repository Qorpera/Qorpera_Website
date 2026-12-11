document.documentElement.classList.add("js");

const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const C = (n) => `assets/cast/${n}.webp`;

const SCENES = {
  hero: {
    ribbons: [
      { y: 0.2, a: 0.04, k: 1.2, p: 0.4, x0: -0.05, x1: 0.55, n: 7 },
      { y: 0.16, a: 0.035, k: 1.0, p: 2.2, x0: 0.5, x1: 1.05, n: 6 },
      { y: 0.88, a: 0.03, k: 1.4, p: 1.1, x0: 0.05, x1: 0.95, n: 8 },
    ],
    stars: 9, dust: 0.0018,
    figs: [
      { src: C("moon-blue"), x: 0.15, y: 0.38, f: 0.2, r: -0.12 },
      { src: C("bolt-purple"), x: 0.36, y: 0.31, f: 0.15, r: -0.1 },
      { src: C("puzzle-green"), x: 0.64, y: 0.31, f: 0.15, r: 0.12 },
      { src: C("cloud-sky"), x: 0.85, y: 0.36, f: 0.21, r: 0.05 },
      { src: C("heart-pink"), x: 0.29, y: 0.66, f: 0.28, r: -0.14 },
      { src: C("star-orange"), x: 0.71, y: 0.66, f: 0.27, r: 0.14 },
      { src: C("crown-gold"), x: 0.5, y: 0.6, f: 0.42, r: 0 },
    ],
  },
  "g-co": { ribbons: rib(0.18, 0.84), stars: 6, figs: [{ src: C("crown-gold"), x: 0.76, y: 0.56, f: 0.6, m: { x: 0.5, y: 0.27, f: 0.4 } }] },
  "g-cs": { ribbons: rib(0.2, 0.86), stars: 6, figs: [{ src: C("heart-pink"), x: 0.25, y: 0.56, f: 0.6, r: -0.1, m: { x: 0.5, y: 0.27, f: 0.4 } }] },
  "g-web": { ribbons: rib(0.16, 0.82), stars: 6, figs: [{ src: C("bolt-purple"), x: 0.76, y: 0.55, f: 0.6, r: 0.1, m: { x: 0.5, y: 0.26, f: 0.38 } }] },
  "g-books": { ribbons: rib(0.22, 0.88), stars: 6, figs: [{ src: C("star-orange"), x: 0.25, y: 0.55, f: 0.6, r: -0.08, m: { x: 0.5, y: 0.27, f: 0.4 } }] },
  "g-brand": { ribbons: rib(0.18, 0.85), stars: 6, figs: [{ src: C("cloud-sky"), x: 0.76, y: 0.52, f: 0.58, m: { x: 0.5, y: 0.25, f: 0.4 } }] },
  "g-market": { ribbons: rib(0.2, 0.86), stars: 8, figs: [{ src: C("moon-blue"), x: 0.24, y: 0.52, f: 0.6, r: -0.12, m: { x: 0.5, y: 0.25, f: 0.4 } }] },
  "g-together": {
    ribbons: rib(0.18, 0.86), stars: 6,
    figs: [
      { src: C("cloud-sky"), x: 0.72, y: 0.46, f: 0.46, m: { x: 0.36, y: 0.22, f: 0.3 } },
      { src: C("heart-pink"), x: 0.86, y: 0.74, f: 0.3, r: 0.16, m: { x: 0.68, y: 0.3, f: 0.22 } },
    ],
  },
  stage: {
    ribbons: [
      { y: 0.14, a: 0.05, k: 1.1, p: 0.3, x0: 0.12, x1: 0.62, n: 7 },
      { y: 0.24, a: 0.04, k: 1.3, p: 2.6, x0: 0.45, x1: 0.95, n: 6 },
      { y: 0.84, a: 0.04, k: 1.2, p: 1.4, x0: 0.2, x1: 0.85, n: 7 },
    ],
    stars: 12, dust: 0.0016,
    figs: [
      { src: C("heart-pink"), x: 0.06, y: 0.7, f: 0.62, r: -0.2, m: { x: 0.1, y: 0.92, f: 0.34 } },
      { src: C("moon-blue"), x: 0.94, y: 0.32, f: 0.56, r: 0.2, m: { x: 0.92, y: 0.08, f: 0.3 } },
      { src: C("star-orange"), x: 0.88, y: 0.84, f: 0.26, r: 0.12, m: { x: 0.86, y: 0.94, f: 0.18 } },
    ],
  },
  band: {
    ribbons: [
      { y: 0.12, a: 0.03, k: 1.0, p: 0.4, x0: -0.05, x1: 0.45, n: 8 },
      { y: 0.2, a: 0.035, k: 1.2, p: 2.4, x0: 0.55, x1: 1.05, n: 7 },
      { y: 0.36, a: 0.03, k: 1.4, p: 1.2, x0: 0.25, x1: 0.75, n: 5 },
    ],
    stars: 12, dust: 0.0014,
    figs: [
      { src: C("crown-gold"), x: 0.09, y: 0.36, f: 0.3, r: -0.16, m: null },
      { src: C("puzzle-green"), x: 0.92, y: 0.4, f: 0.24, r: 0.18, m: null },
    ],
  },
  "p-platform": {
    ribbons: rib(0.18, 0.86), stars: 7,
    figs: [
      { src: C("heart-pink"), x: 0.22, y: 0.66, f: 0.32, r: -0.16 },
      { src: C("star-orange"), x: 0.79, y: 0.66, f: 0.3, r: 0.16 },
      { src: C("crown-gold"), x: 0.5, y: 0.54, f: 0.6 },
    ],
  },
  "p-box": { ribbons: rib(0.16, 0.88), stars: 8, box: { src: "assets/photos/boks.webp", x: 0.5, y: 0.56, w: 1.05, face: [[64.9, 52.6, 4.1, 14.6, -3], [72.3, 52.4, 4.1, 14.6, -3]] } },
  "p-cover": { ribbons: rib(0.16, 0.9), stars: 7, plate: { x: 0.5, y: 0.7, rx: 0.3, ry: 0.085, t: 0.055 }, figs: [{ src: C("star-orange"), x: 0.5, y: 0.47, f: 0.44, foot: true }] },
  price: {
    ribbons: [
      { y: 0.1, a: 0.025, k: 1.1, p: 0.6, x0: -0.05, x1: 0.6, n: 7 },
      { y: 0.36, a: 0.03, k: 1.0, p: 2.1, x0: 0.4, x1: 1.05, n: 6 },
    ],
    stars: 8, dust: 0.0014,
    figs: [
      { src: C("heart-pink"), x: 0.27, y: 0.22, f: 0.2, r: -0.14, m: { x: 0.2, y: 0.11, f: 0.34 } },
      { src: C("star-orange"), x: 0.73, y: 0.22, f: 0.19, r: 0.14, m: { x: 0.8, y: 0.11, f: 0.32 } },
      { src: C("crown-gold"), x: 0.5, y: 0.22, f: 0.3, m: { x: 0.5, y: 0.1, f: 0.56 } },
    ],
  },
};

function rib(top, bottom) {
  return [
    { y: top, a: 0.045, k: 1.15, p: 0.5, x0: -0.05, x1: 0.62, n: 6 },
    { y: top + 0.07, a: 0.035, k: 1.3, p: 2.3, x0: 0.42, x1: 1.05, n: 5 },
    { y: bottom, a: 0.035, k: 1.2, p: 1.3, x0: 0.08, x1: 0.92, n: 7 },
  ];
}

const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const images = new Map();
function load(src) {
  if (!images.has(src)) {
    images.set(src, new Promise((res) => {
      const im = new Image();
      im.decoding = "async";
      im.onload = () => res(im);
      im.onerror = () => res(null);
      im.src = src;
    }));
  }
  return images.get(src);
}

function dot(ctx, x, y, s) {
  ctx.fillRect(x - s / 2, y - s / 2, s, s);
}

function ribbon(ctx, W, H, R, o) {
  const x0 = o.x0 * W, x1 = o.x1 * W, len = x1 - x0, n = o.n || 6, gap = Math.max(2.6, Math.min(W, H) * 0.007);
  for (let s = 0; s < n; s++) {
    const c = s - (n - 1) / 2;
    const off = c * gap;
    const weight = 1 - (Math.abs(c) / (n / 2)) * 0.55;
    const phase = R() * 0.6;
    for (let x = x0; x < x1; x += 1.15) {
      const t = (x - x0) / len;
      const taper = Math.pow(Math.sin(Math.PI * t), 0.85);
      const y = o.y * H
        + o.a * H * Math.sin(t * Math.PI * 2 * o.k + o.p)
        + o.a * 0.35 * H * Math.sin(t * Math.PI * 2 * o.k * 2.4 + o.p * 1.7 + phase)
        + off * (0.25 + 0.75 * taper);
      const p = taper * weight * (0.55 + 0.35 * Math.sin(t * 40 + s));
      if (R() < p) {
        ctx.globalAlpha = 0.55 + R() * 0.4;
        dot(ctx, x + (R() - 0.5) * 0.9, y + (R() - 0.5) * 0.9, 1.05 + R() * 0.55);
      }
    }
  }
  ctx.globalAlpha = 1;
}

function dust(ctx, W, H, R, d) {
  const n = Math.round(W * H * d);
  for (let i = 0; i < n; i++) {
    const x = R() * W, y = R() * H;
    ctx.globalAlpha = 0.18 + R() * 0.5;
    dot(ctx, x, y, 0.9 + R() * 0.8);
  }
  ctx.globalAlpha = 1;
}

function star(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = "rgba(210,218,255,0.95)";
  ctx.shadowBlur = s * 0.9;
  ctx.beginPath();
  const k = s * 0.13;
  ctx.moveTo(0, -s);
  ctx.quadraticCurveTo(k, -k, s, 0);
  ctx.quadraticCurveTo(k, k, 0, s);
  ctx.quadraticCurveTo(-k, k, -s, 0);
  ctx.quadraticCurveTo(-k, -k, 0, -s);
  ctx.fill();
  ctx.restore();
}

function sample(im, w, h) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  const x = c.getContext("2d", { willReadFrequently: true });
  x.drawImage(im, 0, 0, c.width, c.height);
  return { d: x.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height };
}

const FACES = {
  crown: [[56.74, 55.25, 5.96, 14.79, -10.81], [69.44, 53.79, 5.92, 14.59, -10.85]],
  heart: [[65.35, 45.45, 6.56, 16.86, -9.49], [78.89, 45.43, 6.41, 16.86, -9.99]],
  star: [[53, 54.5, 6, 14.7, -12], [65.61, 52.95, 6, 14.7, -12]],
  cloud: [[55, 64, 6, 14.7, -12], [67.61, 62.45, 6, 14.7, -12]],
  moon: [[54.7, 67.27, 6, 14.7, -12], [67.3, 65.73, 6, 14.7, -12]],
  bolt: [[45.25, 48.71, 5.47, 13.4, -12], [56.75, 47.29, 5.47, 13.4, -12]],
  puzzle: [[50.25, 49.71, 5.47, 13.4, -12], [61.75, 48.29, 5.47, 13.4, -12]],
};

function distance(mask, w, h) {
  const D = new Float32Array(w * h);
  const big = 1e6;
  for (let i = 0; i < D.length; i++) D[i] = mask[i] ? big : 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    if (!D[i]) continue;
    let v = D[i];
    if (x > 0) v = Math.min(v, D[i - 1] + 1);
    if (y > 0) v = Math.min(v, D[i - w] + 1);
    if (x > 0 && y > 0) v = Math.min(v, D[i - w - 1] + 1.414);
    if (x < w - 1 && y > 0) v = Math.min(v, D[i - w + 1] + 1.414);
    D[i] = v;
  }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
    const i = y * w + x;
    if (!D[i]) continue;
    let v = D[i];
    if (x < w - 1) v = Math.min(v, D[i + 1] + 1);
    if (y < h - 1) v = Math.min(v, D[i + w] + 1);
    if (x < w - 1 && y < h - 1) v = Math.min(v, D[i + w + 1] + 1.414);
    if (x > 0 && y < h - 1) v = Math.min(v, D[i + w - 1] + 1.414);
    D[i] = v;
  }
  return D;
}

function blur(A, w, h, r) {
  const T = new Float32Array(A.length);
  for (let y = 0; y < h; y++) {
    let acc = 0, n = 0;
    for (let x = -r; x < w; x++) {
      if (x + r < w) { acc += A[y * w + x + r]; n++; }
      if (x - r - 1 >= 0) { acc -= A[y * w + x - r - 1]; n--; }
      if (x >= 0) T[y * w + x] = acc / n;
    }
  }
  for (let x = 0; x < w; x++) {
    let acc = 0, n = 0;
    for (let y = -r; y < h; y++) {
      if (y + r < h) { acc += T[(y + r) * w + x]; n++; }
      if (y - r - 1 >= 0) { acc -= T[(y - r - 1) * w + x]; n--; }
      if (y >= 0) A[y * w + x] = acc / n;
    }
  }
}

function inEye(eyes, px, py, pad) {
  for (const e of eyes) {
    const dx = px - e.x, dy = py - e.y;
    const u = dx * e.c + dy * e.s, v = -dx * e.s + dy * e.c;
    const hw = e.w / 2 + pad, hh = e.h / 2 + pad;
    const r = hw, cy = Math.max(0, Math.abs(v) - (hh - r));
    if (u * u + cy * cy <= r * r) return true;
  }
  return false;
}

function engrave(ctx, im, cx, cy, w, h, rot, R, opt = {}) {
  const S = sample(im, w, h);
  const N = S.w * S.h;
  const mask = new Uint8Array(N);
  const L = new Float32Array(N);
  const lums = [];
  for (let i = 0, p = 0; i < N; i++, p += 4) {
    const a = S.d[p + 3];
    L[i] = (0.299 * S.d[p] + 0.587 * S.d[p + 1] + 0.114 * S.d[p + 2]) / 255;
    if (a > 128) { mask[i] = 1; lums.push(L[i]); }
  }
  if (!lums.length) return;
  lums.sort((a, b) => a - b);
  const lo = lums[Math.floor(lums.length * 0.03)], hi = lums[Math.floor(lums.length * 0.97)];
  const span = Math.max(0.04, hi - lo);
  const D = distance(mask, S.w, S.h);
  const R0 = Math.max(4, Math.min(S.w, S.h) * (opt.dome || 0.42));
  const Z = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const t = Math.min(1, D[i] / R0);
    Z[i] = Math.sqrt(1 - (1 - t) * (1 - t)) * R0;
  }
  const br = Math.max(2, Math.round(R0 * 0.22));
  blur(Z, S.w, S.h, br);
  blur(Z, S.w, S.h, br);
  const lx = -0.58, ly = -0.7, lz = 0.42;
  const eyes = (opt.face || []).map(([x, y, ew, eh, r]) => {
    const a = (r * Math.PI) / 180;
    return { x: (x / 100) * S.w, y: (y / 100) * S.h, w: (ew / 100) * S.w, h: (eh / 100) * S.h, c: Math.cos(a), s: Math.sin(a) };
  });
  const gap = Math.max(1.6, S.w * 0.018);
  const step = opt.step || 1.4;
  const per = (Math.PI * 2) / Math.max(4.2, S.w * 0.026);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot || 0);
  for (let gy = 0; gy < S.h; gy += step) {
    for (let gx = 0; gx < S.w; gx += step) {
      const jx = gx + (R() - 0.5) * step * 0.5, jy = gy + (R() - 0.5) * step * 0.5;
      const ix = Math.min(S.w - 2, Math.max(1, Math.round(jx))), iy = Math.min(S.h - 2, Math.max(1, Math.round(jy)));
      const i = iy * S.w + ix;
      if (!mask[i]) continue;
      if (eyes.length && inEye(eyes, jx, jy, gap)) continue;
      const dx = (Z[i + 1] - Z[i - 1]) / 2, dy = (Z[i + S.w] - Z[i - S.w]) / 2;
      const nl = Math.hypot(dx, dy, 1);
      const diff = Math.max(0, (-dx * lx - dy * ly + lz) / nl);
      const spec = Math.pow(diff, 14);
      const detail = (L[i] - lo) / span - 0.5;
      let d = 0.13 + 0.95 * Math.pow(diff, 1.5) + 0.55 * spec + 0.18 * detail;
      const hatch = 0.5 + 0.5 * Math.sin((jx * 0.74 + jy * 0.67 + Z[i] * 0.9) * per);
      d = d > 0.85 ? Math.max(d * hatch, 0.85) : d * (0.35 + 0.9 * hatch);
      if (D[i] < 1.8) d = Math.max(d, 0.92);
      else if (D[i] < 3.2 && diff < 0.45) d = Math.max(d, 0.5);
      if (R() < d) {
        ctx.globalAlpha = 0.72 + R() * 0.28;
        dot(ctx, jx - S.w / 2, jy - S.h / 2, 1 + R() * 0.55);
      }
    }
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#ffffff";
  for (const e of eyes) {
    ctx.save();
    ctx.translate(e.x - S.w / 2, e.y - S.h / 2);
    ctx.rotate(Math.atan2(e.s, e.c));
    ctx.beginPath();
    ctx.roundRect(-e.w / 2, -e.h / 2, e.w, e.h, e.w / 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = "#e9ecff";
  ctx.restore();
}

function plate(ctx, W, H, R, o) {
  const cx = o.x * W, cy = o.y * H, u = Math.min(W, H * 1.55);
  const rx = o.rx * u, ry = o.ry * u * 1.2, t = o.t * u;
  const step = 1.45;
  for (let y = cy - ry - 2; y < cy + ry + t + 2; y += step) {
    for (let x = cx - rx - 2; x < cx + rx + 2; x += step) {
      const jx = x + (R() - 0.5) * step * 0.8, jy = y + (R() - 0.5) * step * 0.8;
      const nx = (jx - cx) / rx;
      const top = ((jx - cx) / rx) ** 2 + ((jy - cy) / ry) ** 2;
      const bot = ((jx - cx) / rx) ** 2 + ((jy - cy - t) / ry) ** 2;
      let d = 0;
      if (top <= 1) {
        d = 0.32 + 0.4 * (1 - Math.min(1, Math.hypot(nx + 0.35, (jy - cy) / ry + 0.4) * 0.7));
        if (top > 0.9) d = 0.92;
      } else if (bot <= 1 && jy > cy) {
        d = 0.16 + 0.22 * (1 - (jy - cy) / (t + ry)) + 0.12 * (1 - Math.abs(nx));
        if (bot > 0.9) d = 0.8;
      } else continue;
      d *= 0.72 + 0.28 * Math.sin((jx + jy) * 1.3);
      if (R() < d) {
        ctx.globalAlpha = 0.8 + R() * 0.2;
        dot(ctx, jx, jy, 1.05 + R() * 0.5);
      }
    }
  }
  ctx.globalAlpha = 1;
  return { top: cy - ry * 0.25, u };
}

const drawn = new WeakMap();
async function paint(cv) {
  const host = cv.parentElement;
  const cfg = SCENES[cv.dataset.scene];
  if (!cfg) return;
  const r = host.getBoundingClientRect();
  const W = r.width, H = r.height;
  if (W < 10 || H < 10) return;
  const key = `${Math.round(W)}x${Math.round(H)}`;
  if (drawn.get(cv) === key) return;
  drawn.set(cv, key);
  const srcs = [...(cfg.figs || []).map((f) => f.src), ...(cfg.box ? [cfg.box.src] : [])];
  const ims = await Promise.all(srcs.map(load));
  if (drawn.get(cv) !== key) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  const ctx = cv.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const R = rng(Number(host.dataset.seed || 7) * 7919);
  const narrow = W < 560;
  ctx.fillStyle = "#e9ecff";
  dust(ctx, W, H, R, cfg.dust || 0.0012);
  for (const o of cfg.ribbons || []) ribbon(ctx, W, H, R, narrow ? { ...o, a: o.a * 0.6 } : o);
  let footY = null;
  if (cfg.plate) footY = plate(ctx, W, H, R, cfg.plate);
  if (cfg.box && ims[ims.length - 1]) {
    const im = ims[ims.length - 1];
    const bw = Math.min(W * cfg.box.w, H * 1.55 * cfg.box.w), bh = bw * (im.naturalHeight / im.naturalWidth);
    engrave(ctx, im, cfg.box.x * W, cfg.box.y * H, bw, bh, 0, R, { dome: 0.3, face: cfg.box.face });
  }
  (cfg.figs || []).forEach((f, i) => {
    const im = ims[i];
    if (!im) return;
    let p = f;
    if (narrow && f.m === null) return;
    if (narrow && f.m) p = { ...f, ...f.m };
    const u = Math.min(H, W * 0.64);
    const s = p.f * u;
    let y = p.y * H;
    if (f.foot && footY) y = footY.top - s * 0.42;
    const kind = f.src.split("/").pop().split("-")[0];
    engrave(ctx, im, p.x * W, y, s, s, p.r || 0, R, { face: FACES[kind] });
  });
  ctx.fillStyle = "#ffffff";
  const n = cfg.stars || 0;
  for (let i = 0; i < n; i++) {
    const s = 3 + R() * R() * 9;
    star(ctx, R() * W, R() * H, s);
  }
  if (!host.dataset.sparked) {
    host.dataset.sparked = "1";
    const k = Number(host.dataset.sparks || 0);
    const SR = rng(Number(host.dataset.seed || 3) * 131);
    for (let i = 0; i < k; i++) {
      const el = document.createElement("i");
      el.className = "spark";
      el.style.left = `${4 + SR() * 92}%`;
      el.style.top = `${4 + SR() * 88}%`;
      el.style.setProperty("--s", `${8 + SR() * 12}px`);
      el.style.setProperty("--t", `${3 + SR() * 4}s`);
      el.style.setProperty("--dl", `${-SR() * 6}s`);
      el.setAttribute("aria-hidden", "true");
      host.insertBefore(el, cv.nextSibling);
    }
  }
}

const canvases = $$("canvas.stip");
const seen = new Set();
const io = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) { seen.add(e.target); paint(e.target); }
}, { rootMargin: "800px 0px" });
canvases.forEach((c) => io.observe(c));
let rt;
let lastW = innerWidth;
addEventListener("resize", () => {
  clearTimeout(rt);
  rt = setTimeout(() => {
    if (Math.abs(innerWidth - lastW) < 2) return;
    lastW = innerWidth;
    seen.forEach((c) => paint(c));
  }, 180);
});

const reveal = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add("is-in"); reveal.unobserve(e.target); }
}, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
$$(".reveal").forEach((el) => reveal.observe(el));

const REPLY = {
  "Caféer": "Godt. Jeg laver en liste over caféerne i København og viser dig den i morgen.",
  "Gavebutikker": "Godt. Jeg finder de gavebutikker, der sælger keramik, og viser dig dem i morgen.",
  "Begge dele": "Godt. Jeg laver en liste over caféer og gavebutikker og viser dig den i morgen.",
};

const island = $("#island");
const islandHead = $(".island__head", island);
islandHead.addEventListener("click", () => {
  const open = !island.classList.contains("is-open");
  island.classList.toggle("is-open", open);
  islandHead.setAttribute("aria-expanded", String(open));
  if (!open) {
    $(".island__ask", island).hidden = false;
    $(".island__reply", island).hidden = true;
  }
});
$$("[data-answer]", island).forEach((b) => b.addEventListener("click", () => {
  const rep = $(".island__reply", island);
  rep.innerHTML = `<small>Du svarede: ${b.dataset.answer}</small>${REPLY[b.dataset.answer]}`;
  $(".island__ask", island).hidden = true;
  rep.hidden = false;
  $(".island__label", island).textContent = "Sendt til Marked";
}));

const qcard = $("#qcard");
$$("[data-answer]", qcard).forEach((b) => b.addEventListener("click", () => {
  $("[data-said]", qcard).textContent = b.dataset.answer;
  $("[data-reply]", qcard).textContent = REPLY[b.dataset.answer];
  qcard.classList.add("is-said");
}));
$("[data-again]", qcard).addEventListener("click", () => qcard.classList.remove("is-said"));

const tabs = $$('.seg [role="tab"]');
tabs.forEach((t) => t.addEventListener("click", () => {
  tabs.forEach((x) => {
    const on = x === t;
    x.setAttribute("aria-selected", String(on));
    $("#" + x.getAttribute("aria-controls")).classList.toggle("is-on", on);
  });
}));

const figs = $$("#quote figure"), qdots = $$("#quote-dots button");
let qi = 0, qt;
function quote(i) {
  qi = (i + figs.length) % figs.length;
  figs.forEach((f, k) => f.classList.toggle("is-on", k === qi));
  qdots.forEach((d, k) => { d.classList.toggle("is-on", k === qi); d.setAttribute("aria-selected", String(k === qi)); });
}
function qplay() { clearInterval(qt); if (!quiet) qt = setInterval(() => quote(qi + 1), 5200); }
qdots.forEach((d, k) => d.addEventListener("click", () => { quote(k); qplay(); }));
qplay();

const track = $("#track");
const prev = $('[data-film="-1"]'), next = $('[data-film="1"]');
function filmState() {
  prev.disabled = track.scrollLeft < 8;
  next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
}
$$("[data-film]").forEach((b) => b.addEventListener("click", () => {
  const card = $(".gcard", track);
  track.scrollBy({ left: Number(b.dataset.film) * (card.offsetWidth + 22), behavior: quiet ? "auto" : "smooth" });
}));
track.addEventListener("scroll", filmState, { passive: true });
filmState();

const AGENTS = [
  ["crown-gold", "Co-Founder", "Ansætter holdet"],
  ["heart-pink", "Kundeservice", "Svarer på mails"],
  ["moon-blue", "Marked", "Venter på dig"],
  ["star-orange", "Bogholder", "Næste: Regnskab · 17.00"],
  ["cloud-sky", "Visuel identitet", "Tegner"],
  ["bolt-purple", "Webdesign", "Bygger"],
  ["puzzle-green", "Produkt", "Ansat i dag"],
];
const AGENTS2 = [
  ["bolt-green", "Webdesign"], ["heart-purple", "Kundeservice"], ["crown-sky", "Co-Founder"], ["puzzle-red", "Produkt"],
  ["star-gold", "Bogholder"], ["cloud-pink", "Visuel identitet"], ["moon-orange", "Marked"],
];
const ICON = {
  mail: '<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',
  members: '<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6"/><circle cx="17" cy="9.5" r="2.4"/><path d="M16 14.6c2.4.1 4 1.5 4.6 4.4"/>',
  bank: '<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v7M9.7 10v7M14.3 10v7M19 10v7"/><path d="M3.5 20h17"/>',
  board: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="4.5" rx="1.5"/><rect x="13" y="11" width="7" height="9" rx="1.5"/><rect x="4" y="13.5" width="7" height="6.5" rx="1.5"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.4 5.2 3.4 8.5s-1 6.1-3.4 8.5c-2.4-2.4-3.4-5.2-3.4-8.5s1-6.1 3.4-8.5Z"/>',
  spark: '<path d="M12 3.5c.6 4.4 2.6 7 8.5 8.5-5.9 1.5-7.9 4.1-8.5 8.5-.6-4.4-2.6-7-8.5-8.5 5.9-1.5 7.9-4.1 8.5-8.5Z"/>',
};
const APPS = [["mail", "Postkasse", "#2047bd"], ["members", "Medlemmer", "#a145f7"], ["bank", "Bank", "#0fbd59"], ["board", "Koncepter", "#fcb51b"], ["globe", "Hjemmesider", "#2047bd"], ["spark", "Nyheder", "#f96e2d"]];
const agentTile = ([src, name, line]) => `<div class="tile"><div class="tile__icon"><img src="${C(src)}" alt="" loading="lazy"></div><span>${name}</span>${line ? `<small>${line}</small>` : ""}</div>`;
const appTile = ([k, name, col]) => `<div class="tile"><div class="tile__icon" style="background:linear-gradient(180deg, ${col}, color-mix(in srgb, ${col} 72%, #000))"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg></div><span>${name}</span></div>`;
function fill(lane, items, tile) {
  const unit = items.map(tile).join("");
  let html = unit;
  while (html.length / unit.length < 3) html += unit;
  lane.innerHTML = html + html;
  lane.setAttribute("aria-hidden", "true");
}
fill($('[data-lane="agents"]'), AGENTS, agentTile);
fill($('[data-lane="apps"]'), APPS, appTile);
fill($('[data-lane="agents2"]'), AGENTS2, agentTile);

const toggle = $("#toggle"), lanes = $("#lanes");
function setOn(on) {
  toggle.setAttribute("aria-checked", String(on));
  lanes.classList.toggle("is-off", !on);
}
setOn(false);
toggle.addEventListener("click", () => setOn(toggle.getAttribute("aria-checked") !== "true"));
new IntersectionObserver((es, ob) => {
  if (es[0].isIntersecting) { setTimeout(() => setOn(true), quiet ? 0 : 450); ob.disconnect(); }
}, { threshold: 0.4 }).observe(toggle);

const SALDO = [58400, 59100, 61800, 61200, 64900, 66300, 69800, 71400, 74200, 76900, 81100, 84200];
const AHEAD = [84200, 87600, 90100];
(function chart() {
  const n = SALDO.length + AHEAD.length - 1, W = 600, H = 120, lo = 50000, hi = 95000;
  const x = (i) => (i / n) * W, y = (v) => H - ((v - lo) / (hi - lo)) * H;
  const path = (pts, from) => pts.map((v, i) => `${i ? "L" : "M"}${x(from + i).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const last = SALDO.length - 1;
  $("#chart").innerHTML = `<svg viewBox="0 -6 ${W} ${H + 12}" preserveAspectRatio="none" aria-label="Saldo over tid, med de næste måneder stiplet">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0fbd59" stop-opacity=".22"/><stop offset="1" stop-color="#0fbd59" stop-opacity="0"/></linearGradient></defs>
    <path d="${path(SALDO, 0)} L${x(last)} ${H} L0 ${H}Z" fill="url(#g)"/>
    <path d="${path(SALDO, 0)}" fill="none" stroke="#0fbd59" stroke-width="2.4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    <path d="${path(AHEAD, last)}" fill="none" stroke="#0fbd59" stroke-width="2.2" stroke-dasharray="5 6" vector-effect="non-scaling-stroke" opacity=".7"/>
    <circle cx="${x(last)}" cy="${y(SALDO[last])}" r="4.5" fill="#fff" stroke="#0fbd59" stroke-width="2.4" vector-effect="non-scaling-stroke"/>
  </svg>`;
})();

const STOPS = [0, 50000, 150000, 500000, 2000000];
const TIERS = [[100000, 0.1], [250000, 0.05], [500000, 0.02], [1000000, 0.01], [Infinity, 0.002]];
const kr = (n) => `${Math.round(n).toLocaleString("da-DK")} kr.`;
function fromPos(p) {
  const seg = Math.min(3, Math.floor(p / 250)), t = (p - seg * 250) / 250;
  const v = STOPS[seg] + (STOPS[seg + 1] - STOPS[seg]) * t;
  const q = v < 50000 ? 500 : v < 150000 ? 1000 : v < 500000 ? 5000 : 25000;
  return Math.round(v / q) * q;
}
function shareOf(v) {
  let left = v, prevCap = 0, sum = 0;
  for (const [cap, rate] of TIERS) {
    const part = Math.max(0, Math.min(left, cap - prevCap));
    sum += part * rate;
    left -= part;
    prevCap = cap;
    if (left <= 0) break;
  }
  return sum;
}
const range = $("#range"), stepEls = $$("#steps .step");
function price() {
  const p = Number(range.value), v = fromPos(p), s = shareOf(v);
  $("#sales").textContent = kr(v);
  $("#keep").textContent = kr(v - s);
  $("#share").textContent = kr(s);
  $("#pct").textContent = v ? `${(s / v * 100).toLocaleString("da-DK", { maximumFractionDigits: 1 })} % af dit salg` : "Intet salg, intet at dele";
  range.style.setProperty("--fill", `${p / 10}%`);
  range.setAttribute("aria-valuetext", kr(v));
  const caps = [0, 100000, 250000, 500000, 1000000];
  stepEls.forEach((el, i) => el.classList.toggle("is-hit", v > caps[i]));
}
range.addEventListener("input", price);
price();

const dock = $("#dock");
let pastHero = false, atEnd = false;
const sync = () => dock.classList.toggle("is-on", pastHero && !atEnd);
new IntersectionObserver((es) => {
  const e = es[0];
  pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
  sync();
}).observe($(".hero__ctas"));
new IntersectionObserver((es) => { atEnd = es.some((e) => e.isIntersecting); sync(); }, { threshold: 0.05 }).observe($("#slut"));

const lightZones = new Map();
const lightObs = new IntersectionObserver((es) => {
  es.forEach((e) => lightZones.set(e.target, e.isIntersecting));
  document.documentElement.classList.toggle("is-light-nav", [...lightZones.values()].some(Boolean));
}, { rootMargin: "0px 0px -92% 0px" });
$$("[data-light]").forEach((el) => lightObs.observe(el));

$("#note [data-close]").addEventListener("click", () => $("#note").remove());
if (!quiet) document.documentElement.classList.add("smooth");
