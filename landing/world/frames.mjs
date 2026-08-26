/* =============================================================================
 * THE WHITE FLOOR — the campaign catalogue.
 *
 * Every frame Company41 ships, as data. A frame declares which channel sizes it
 * renders at; `render.mjs` turns the whole catalogue into PNGs.
 *
 * Adding a frame means adding an entry here. Adding a *format* means going back
 * to the universe document first — there are six, and a seventh is a decision.
 * ========================================================================== */

import { avatars, characterLight, composer, light, machines, shell, signoff, staff, wordmark, CAST } from "./world.mjs";

/** Real channel sizes, not arbitrary ratios. */
export const SIZES = {
  w16x9: { w: 1920, h: 1080, use: "YouTube, display, OG" },
  link: { w: 1200, h: 628, use: "LinkedIn and Meta link posts" },
  sq: { w: 1080, h: 1080, use: "Feed, square" },
  v4x5: { w: 1080, h: 1350, use: "Meta and Instagram feed" },
  v9x16: { w: 1080, h: 1920, use: "Stories, Reels, TikTok" },
};

const frames = [];
const add = (f) => frames.push(f);

/* =============================================================================
 * 01 — THE TURN
 * A six-beat storyboard. Opens on something the viewer already has, closes on
 * the mark completing 41 -> AI and settling back to 41.
 * ========================================================================== */
const TURN_SENTENCE = "an idea you had in the car";

const TURN_BEATS = [
  {
    n: 1,
    note: "White floor, no light. A company that has not started yet.",
    html: () => `${light("none")}<div class="stage"><p class="body" style="font-size:calc(3 * var(--u))">${TURN_SENTENCE}</p></div>`,
  },
  {
    n: 2,
    note: "The light starts to come up. The composer arrives, empty.",
    html: () => `${light("dawn", 0.5)}<div class="stage">${composer({ width: 68 })}</div>`,
  },
  {
    n: 3,
    note: "The sentence lands in the composer. Folio steps onto the edge and looks at it.",
    html: () =>
      `${light("day", 0.8)}<div class="stage">${composer({
        width: 68,
        text: TURN_SENTENCE,
        on: staff("folio", { size: 15, onledge: true, left: 4, gaze: [0.1, 0.55] }),
      })}</div>`,
  },
  {
    n: 4,
    note: "Full light. The company exists: staff, work, a place to stand.",
    html: () =>
      `${light("full")}<div class="stage stage--wide">` +
      shell({
        width: 92,
        on:
          staff("folio", { size: 14, onledge: true, left: 6, gaze: [0.2, 0.5] }) +
          staff("wisp", { size: 14, onledge: true, right: 6, gaze: [-0.2, 0.5] }),
      }) +
      `</div>`,
  },
  {
    n: 5,
    note: "The turn completes. Same parts, different reading. Nothing was added.",
    html: () => `${light("day", 0.55)}<div class="stage">${wordmark({ m: 1, big: true })}</div>`,
  },
  {
    n: 6,
    note: "It settles back to 41 and the claim lands.",
    html: () =>
      `${light("day", 0.55)}<div class="stage stack--tight">${wordmark({ m: 0, big: true })}` +
      `<p class="line line--small" style="margin-top:calc(1.4 * var(--u))">Build companies that can work.</p></div>`,
  },
];

for (const beat of TURN_BEATS) {
  add({
    id: `turn-beat-${beat.n}`,
    format: "01 The Turn",
    title: `Beat ${beat.n}`,
    note: beat.note,
    sizes: ["w16x9"],
    html: beat.html,
  });
}
/* Social cutdowns of the closing beat, so the campaign ends the same way on
 * every channel rather than being re-designed per placement. */
add({
  id: "turn-close",
  format: "01 The Turn",
  title: "Closing frame",
  note: "The end card, cut for vertical and square.",
  sizes: ["v9x16", "sq"],
  html: TURN_BEATS[5].html,
});

/* =============================================================================
 * 02 — ONE SENTENCE
 * The composer is the ad. A real line somebody would type, and the true thing
 * that happens next. Never a promise the build cannot keep.
 * ========================================================================== */
const SENTENCES = [
  { id: "logos", typed: "a small studio that makes logos", payoff: "Logo Land ApS<br>hires itself." },
  { id: "newsletter", typed: "a newsletter about danish design", payoff: "Somebody starts<br>writing it." },
  { id: "chair", typed: "a shop that sells one chair", payoff: "It gets a designer,<br>and an accountant." },
];

for (const s of SENTENCES) {
  add({
    id: `one-sentence-${s.id}`,
    format: "02 One Sentence",
    title: `"${s.typed}"`,
    note: "Typed line above, the true next thing below.",
    sizes: ["v4x5", "sq", "v9x16"],
    html: () =>
      `${light("day")}<div class="stage">` +
      `<div class="stack">` +
      `${composer({ width: 62, text: s.typed, on: staff("folio", { size: 13, onledge: true, left: 3.5, gaze: [0.1, 0.55] }) })}` +
      `<p class="line">${s.payoff}</p>` +
      `</div></div>${signoff({ center: true })}`,
  });
}

/* =============================================================================
 * 03 — STAFF PORTRAIT
 * One character, its own colour as the only light in frame, its job in one
 * line. Runs as a set of seven so the cast is learned before the download.
 * ========================================================================== */
const PORTRAITS = {
  folio: "Folio holds<br>the brief.",
  wisp: "Wisp writes<br>the software.",
  brain: "Brain decides<br>who takes what.",
  pebble: "Pebble watches<br>the money.",
  ribbon: "Ribbon draws it.",
  halo: "Halo reads<br>the contract.",
  bloom: "Bloom says it<br>to the outside.",
};

for (const [id, line] of Object.entries(PORTRAITS)) {
  add({
    id: `portrait-${id}`,
    format: "03 Staff Portrait",
    title: CAST[id].name,
    note: `${CAST[id].role}. Lit in ${CAST[id].tint}.`,
    sizes: ["sq"],
    html: () =>
      `${characterLight(id)}<div class="stage"><div class="stack stack--tight">` +
      `${staff(id, { size: 30 })}` +
      `<p class="line line--small" style="margin-top:calc(2 * var(--u))">${line}</p>` +
      `<p class="eyebrow">${CAST[id].role}</p>` +
      `</div></div>${signoff({ center: true })}`,
  });
}

/* =============================================================================
 * 04 — NIGHT SHIFT
 * The one dark frame. The staff are absent and that is the point.
 * ========================================================================== */
add({
  id: "night-shift",
  format: "04 Night Shift",
  title: "Machines start when the work does",
  note: "The campaign's only dark frame. Never the opening one.",
  sizes: ["w16x9", "v9x16"],
  html: () =>
    `<div class="stage"><div class="stack">` +
    `${machines(["folio", "pebble", "wisp", "ribbon"])}` +
    `<p class="line line--small" style="margin-top:calc(2 * var(--u))">Machines start<br>when the work does.</p>` +
    `<p class="eyebrow">Company computers &middot; EU</p>` +
    `</div></div>${signoff({ center: true, ink: "#ffffff" })}`,
  night: true,
});

/* =============================================================================
 * 05 — TWO FOUNDERS
 * The friends story, and the only frame in the universe containing humans.
 * ========================================================================== */
add({
  id: "two-founders",
  format: "05 Two Founders",
  title: "One file. Two founders.",
  note: "Avatars are placeholders until real photography exists — see README.",
  sizes: ["sq", "v4x5"],
  html: () =>
    `${light("mint")}<div class="stage"><div class="stack stack--tight">` +
    `${avatars(2)}` +
    `<p class="line" style="margin-top:calc(2 * var(--u))">One file.<br>Two founders.</p>` +
    `<p class="eyebrow" style="margin-top:calc(1.4 * var(--u))">Invite with a link</p>` +
    `<div style="margin-top:calc(3 * var(--u));display:flex;gap:calc(2 * var(--u))">` +
    `${staff("ribbon", { size: 11 })}${staff("bloom", { size: 11 })}</div>` +
    `</div></div>${signoff({ center: true })}`,
});

/* =============================================================================
 * 06 — PROOF
 * The real shell, undecorated. Where a sceptic goes to check the claim.
 * ========================================================================== */
add({
  id: "proof",
  format: "06 Proof",
  title: "Your entire company in one place",
  note: "No characters crowding it, no colour planes behind it.",
  sizes: ["w16x9", "link"],
  html: () =>
    `${light("day", 0.45)}<div class="stage stage--wide"><div class="stack stack--tight">` +
    `<p class="line line--small">Your entire company in one place.</p>` +
    `${shell({ width: 105 })}` +
    `</div></div>`,
});

export const FRAMES = frames;
