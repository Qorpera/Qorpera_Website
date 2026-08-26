/* =============================================================================
 * THE WHITE FLOOR — world primitives.
 *
 * Everything a campaign frame is allowed to contain, as functions. A frame that
 * needs an object not exported from this file is either asking for a new world
 * primitive or asking to leave the universe; both are decisions, not edits.
 *
 * Glyph geometry is copied from ../src/Brand.jsx and eye geometry from
 * ../src/creature-data.js so a rendered ad cannot drift from the live site.
 * ========================================================================== */

import { CREATURE_BOUNDS } from "./creature-bounds.mjs";

/* --- the mark ------------------------------------------------------------- */
const LEG_TOP = "M50.5 0 H69.5 L43.74 56 H24.74 Z";
const LEG_GROW = "M24.74 56 H43.74 L23.5 100 H4.5 Z";
const STEM = "M50.5 0 H69.5 V100 H50.5 Z";
const CROSSBAR = "M24.74 56 H98 V75 H16 Z";
const ONE_BAR = "M106 0 H125 V100 H106 Z";
const ONE_FLAG = "M106 0 V25 L83 33 V17 Z";

const APEX = [60, 0];
const LEG_JOINT = [34.24, 56];
const FLAG_JOINT = [106, 9];
const KNOCK_PIVOT = [55, 100];
const STEM_SWING = -24.7;
const ONE_SHIFT = 26;

/* `m` is the turn: 0 is a real 41, 1 is a real AI. Static frames rest at 0 —
 * a mark rendered mid-turn and left there reads as `A1`. */
export function glyphBody(ink = "#0b0b0b", m = 0) {
  const four = `rotate(${(-9.5 * m).toFixed(3)} ${KNOCK_PIVOT[0]} ${KNOCK_PIVOT[1]})`;
  const stem = `rotate(${(STEM_SWING * m).toFixed(3)} ${APEX[0]} ${APEX[1]})`;
  const leg = `translate(${LEG_JOINT[0]} ${LEG_JOINT[1]}) scale(${m.toFixed(4)}) translate(${-LEG_JOINT[0]} ${-LEG_JOINT[1]})`;
  const flag = `translate(${FLAG_JOINT[0]} ${FLAG_JOINT[1]}) scale(${(1 - m).toFixed(4)}) translate(${-FLAG_JOINT[0]} ${-FLAG_JOINT[1]})`;
  const one = `translate(${(ONE_SHIFT * m).toFixed(3)} 0)`;
  return (
    `<g transform="${four}"><g fill="${ink}">` +
    `<path d="${LEG_TOP}"/><path d="${LEG_GROW}" transform="${leg}"/><path d="${STEM}" transform="${stem}"/>` +
    `</g><path d="${CROSSBAR}" fill="${ink}"/></g>` +
    `<g fill="${ink}" transform="${one}"><path d="${ONE_BAR}"/><path d="${ONE_FLAG}" transform="${flag}"/></g>`
  );
}

/** `Company` + the mark, baseline-aligned. `m` runs the turn. */
export function wordmark({ m = 0, ink = "#0b0b0b", big = false } = {}) {
  return (
    `<span class="wordmark${big ? " wordmark--big" : ""}" style="color:${ink}">` +
    `<span>Company</span>` +
    `<span class="wordmark__glyph"><svg viewBox="0 0 158 100" xmlns="http://www.w3.org/2000/svg">${glyphBody(ink, m)}</svg></span>` +
    `</span>`
  );
}

/** The square app tile: white glyph on cobalt, 26/100 radius. */
export function tile() {
  return (
    `<svg class="tile" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">` +
    `<rect width="100" height="100" rx="26" fill="#2d6ff2"/>` +
    `<g transform="translate(21.8 30) scale(0.4)">${glyphBody("#ffffff", 0)}</g></svg>`
  );
}

/* --- the cast ------------------------------------------------------------- */
export const CAST = {
  folio: { name: "Folio", tint: "#1684ff", role: "Product manager" },
  wisp: { name: "Wisp", tint: "#ff365e", role: "Software developer" },
  brain: { name: "Brain", tint: "#8a4dff", role: "Agent manager" },
  pebble: { name: "Pebble", tint: "#00c878", role: "Financial officer" },
  ribbon: { name: "Ribbon", tint: "#ff2994", role: "Product designer" },
  halo: { name: "Halo", tint: "#ff642e", role: "Legal" },
  bloom: { name: "Bloom", tint: "#00bfb3", role: "Marketing" },
};

/* Verbatim from ../src/creature-data.js — never hand-edit, regenerate there. */
const EYES = {
  pebble: { x1: 38.98, y1: 31.64, x2: 57.87, y2: 29.54, r1: -8, r2: -8, w: 4.2, h: 7.87 },
  folio: { x1: 40.25, y1: 45.41, x2: 55.97, y2: 48.28, r1: 6, r2: 6, w: 5.74, h: 9.18 },
  brain: { x1: 54.86, y1: 34.87, x2: 67.29, y2: 31.63, r1: -8, r2: -8, w: 5.4, h: 9.72 },
  wisp: { x1: 40.17, y1: 44.54, x2: 62.02, y2: 47.81, r1: 10, r2: 10, w: 4.37, h: 8.74 },
  halo: { x1: 43.45, y1: 51.01, x2: 55.54, y2: 53.02, r1: -8, r2: -8, w: 3.53, h: 6.05 },
  ribbon: { x1: 36.35, y1: 39.27, x2: 50.49, y2: 35.86, r1: -8, r2: -8, w: 3.9, h: 7.8 },
  bloom: { x1: 41.13, y1: 46.67, x2: 56.1, y2: 45.56, r1: -8, r2: -8, w: 4.44, h: 8.87 },
};

/**
 * A staff member. `size` is in world units (u), so a character keeps the same
 * physical weight across every frame ratio.
 * `gaze` slides both pupils toward what they are watching, in eye-widths.
 */
export function staff(id, { size = 14, onledge = false, left = null, right = null, tint = null, gaze = [0, 0] } = {}) {
  const e = EYES[id];
  const c = CAST[id];
  const b = CREATURE_BOUNDS[id];
  if (!e || !c || !b) throw new Error(`No such staff member: ${id}`);
  /* Standing means the feet touch the surface, not the box. The art carries
   * transparent padding under every character, so `bottom: 100%` alone leaves
   * it hovering by that padding — subtract it, then sink 0.4u into the edge so
   * the contact reads as weight rather than as a sticker on a border. */
  const stand = onledge ? `bottom:calc(100% - 0.4 * var(--u) - ${(1 - b.bottom).toFixed(4)} * var(--size))` : "";
  const style = [
    `--size:calc(${size} * var(--u))`,
    /* Single quotes: this lands inside a double-quoted style attribute, and a
     * double-quoted url() closes the attribute early — which silently drops
     * the character and every declaration after it. */
    `--art:url('../public/creatures/${id}.png')`,
    `--tint:${tint || c.tint}`,
    left !== null ? `left:calc(${left} * var(--u))` : "",
    right !== null ? `right:calc(${right} * var(--u))` : "",
    stand,
  ]
    .filter(Boolean)
    .join(";");
  const eye = (x, y, r) =>
    `<span class="staff__eye" style="left:${(x + gaze[0] * e.w).toFixed(2)}%;top:${(y + gaze[1] * e.h).toFixed(2)}%;` +
    `width:${e.w}%;height:${e.h}%;--r:${r}deg"></span>`;
  return (
    `<span class="staff${onledge ? " staff--onledge" : ""}" style="${style}">` +
    `<span class="staff__body"></span>${eye(e.x1, e.y1, e.r1)}${eye(e.x2, e.y2, e.r2)}</span>`
  );
}

/* --- the light rig -------------------------------------------------------- */
/* A blob is [left%, bottom, width, height, colour, alpha]. `left` is a
 * percentage so lights spread across the frame whatever its ratio; the size and
 * the sink below the floor are in world units, so a light is the same physical
 * presence in a billboard and in a story instead of ballooning with the width.
 * Bottom is negative: the source sits under the floor and only the rise is in
 * frame. */
const RIGS = {
  none: [],
  dawn: [["-14", -19, 64, 50, "201,250,46", 0.5]],
  day: [
    ["-14", -18, 62, 49, "201,250,46", 0.55],
    ["22", -22, 66, 52, "45,111,242", 0.3],
    ["56", -16, 58, 46, "155,233,202", 0.58],
  ],
  full: [
    ["-16", -16, 64, 51, "201,250,46", 0.66],
    ["18", -20, 70, 55, "45,111,242", 0.34],
    ["52", -15, 60, 47, "155,233,202", 0.64],
    ["72", -21, 46, 38, "255,54,94", 0.24],
  ],
  mint: [
    ["-12", -18, 66, 52, "155,233,202", 0.6],
    ["46", -20, 60, 48, "45,111,242", 0.24],
  ],
};

const blob = ([l, b, w, h, rgb, a]) =>
  `<b style="left:${l}%;bottom:calc(${b} * var(--u));width:calc(${w} * var(--u));height:calc(${h} * var(--u));background:rgba(${rgb},${a})"></b>`;

/** Named light rig. `lift` (0..1) is how switched-on the company is. */
export function light(rig = "day", lift = 1) {
  const blobs = RIGS[rig];
  if (!blobs) throw new Error(`No such light rig: ${rig}`);
  if (!blobs.length) return "";
  return `<div class="light" style="--lift:${lift}">${blobs.map(blob).join("")}</div>`;
}

/** A single character-coloured light, for Staff Portraits. */
export function characterLight(id, lift = 1) {
  const hex = CAST[id].tint;
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(",");
  return (
    `<div class="light" style="--lift:${lift}">` +
    blob(["4", -17, 68, 53, rgb, 0.26]) +
    blob(["-16", -20, 54, 44, "201,250,46", 0.34]) +
    `</div>`
  );
}

/* --- terrain -------------------------------------------------------------- */
const ARROW = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;

/** The composer. `on` puts a character standing on its top edge. */
export function composer({ text = "", on = "", width = null } = {}) {
  const style = width ? ` style="width:calc(${width} * var(--u))"` : "";
  return (
    `<div class="composer"${style}>${on}` +
    `<p class="composer__text">${text ? `<b>${text}</b>` : "&nbsp;"}</p>` +
    `<div class="composer__row">` +
    `<span class="composer__chip">+</span><span class="composer__chip">Staff</span>` +
    `<span class="composer__send">${ARROW}</span></div></div>`
  );
}

/* What the staff are actually doing, taken from the app's own strings. The
 * shell is the brand's proof object, so everything in it has to be a thing the
 * product really says. */
const DEFAULT_ROSTER = [
  { id: "folio", state: "Working", active: true },
  { id: "brain", state: "Researching", active: false },
  { id: "pebble", state: "Working", active: false },
  { id: "wisp", state: "Idle", active: false },
  { id: "ribbon", state: "Idle", active: false },
];

const DEFAULT_SAID = {
  eyebrow: "Prepared a first decision",
  said: "I have a first version ready. I found three options that fit the brief and flagged one decision that needs your approval.",
  chips: ["Supplier criteria", "Approve"],
};

/**
 * The product shell. `on` takes staff() markup for characters standing on its
 * top edge — the shell itself clips its corners, so the standing characters
 * hang off a mount around it rather than being cut in half by the radius.
 */
export function shell({ roster = DEFAULT_ROSTER, content = DEFAULT_SAID, width = null, on = "" } = {}) {
  const style = width ? ` style="width:calc(${width} * var(--u))"` : "";
  const rail = roster
    .map((r) => {
      const on_ = r.state !== "Idle";
      return (
        `<div class="shell__row${r.active ? " shell__row--active" : ""}">` +
        `<span class="shell__dot" style="background:${CAST[r.id].tint}"></span>` +
        `<span class="shell__who"><b class="shell__name">${CAST[r.id].name}</b>` +
        `<span class="shell__state${on_ ? " shell__state--on" : ""}">${r.state}</span></span></div>`
      );
    })
    .join("");
  const chips = content.chips
    .map((c, i) => `<span class="shell__chip${i === content.chips.length - 1 ? " shell__chip--go" : ""}">${c}</span>`)
    .join("");
  return (
    `<div class="shell-mount"${style}>${on}<div class="shell">` +
    `<div class="shell__rail">${rail}</div>` +
    `<div class="shell__main"><p class="shell__eyebrow">${content.eyebrow}</p>` +
    `<p class="shell__said">${content.said}</p><div class="shell__chips">${chips}</div>` +
    `<div class="shell__spacer"></div>` +
    `<div class="shell__context"><span>Active computer</span><span>Company memory</span></div></div>` +
    `</div></div>`
  );
}

/** Company computers. Each machine glows in one staff colour. */
export function machines(ids = ["folio", "pebble", "wisp", "ribbon"]) {
  const rows = [[26], [24, 50], [32], [22, 44, 66]];
  return (
    `<div class="machines">` +
    ids
      .map((id, i) => {
        const bars = rows[i % rows.length]
          .map((top, j) => `<i style="top:${top}%;right:${9 + j * 14}%"></i>`)
          .join("");
        return `<div class="machine"><div class="machine__screen" style="--glow:${CAST[id].tint}">${bars}</div><div class="machine__stand"></div><div class="machine__base"></div></div>`;
      })
      .join("") +
    `</div>`
  );
}

/* Placeholder founders. Real photography replaces these before any paid run —
 * see world/README.md. Abstract on purpose: a fake face is a fake customer. */
const FACES = [
  "linear-gradient(148deg,#dfe4ec,#b9c3d2)",
  "linear-gradient(148deg,#e9ded2,#c9b7a2)",
  "linear-gradient(148deg,#d8e4dd,#aec4ba)",
];
export function avatars(n = 2) {
  return `<div class="avatars">${Array.from({ length: n }, (_, i) => `<span style="background-image:${FACES[i % FACES.length]}"></span>`).join("")}</div>`;
}

/** The sign-off block: the mark, same corner, every frame. */
export function signoff({ center = false, ink = "#0b0b0b" } = {}) {
  return `<div class="signoff${center ? " signoff--center" : ""}">${wordmark({ ink })}</div>`;
}
