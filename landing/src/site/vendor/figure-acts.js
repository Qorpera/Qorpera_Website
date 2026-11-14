/* From the Qorpera web client, packages/web/src/ui/figure-acts.ts at origin/master ca95bfd99 (14 Nov 2026), with the
   types stripped by esbuild. The figures on this site act with the product's own code, so they move as they do
   in the app. Do not edit here: take the file again when the app's changes (lane: site-family, figures/). */
const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const ease = (from, to, t) => {
  const x = clamp((t - from) / (to - from));
  return x * x * (3 - 2 * x);
};
const pulse = (t, a, b, c, d) => ease(a, b, t) * (1 - ease(c, d, t));
const TAU = Math.PI * 2;
const REST = Object.freeze({ x: 0, y: 0, turn: 0, scaleX: 1, scaleY: 1 });
const EYE = Object.freeze({ x: 0, y: 0, width: 1, height: 1, rotation: 0, alpha: 1, smile: 0 });
const pair = (eye) => [
  { ...EYE, ...eye },
  { ...EYE, ...eye }
];
const openEyes = () => pair({});
function both(a, b) {
  return {
    x: a.x + b.x,
    y: a.y + b.y,
    turn: a.turn + b.turn,
    scaleX: a.scaleX * b.scaleX,
    scaleY: a.scaleY * b.scaleY
  };
}
function squash(k) {
  return { scaleX: 1 + 0.75 * k, scaleY: 1 - k };
}
const HOP_LAUNCH = 0.2;
const HOP_LAND = 0.7;
function hop(u, height, give = 0.13) {
  if (!(u > 0 && u < 1)) return REST;
  let y = 0, k = 0;
  if (u < HOP_LAUNCH) k = give * pulse(u, 0, 0.12, 0.14, HOP_LAUNCH);
  else if (u < HOP_LAND) {
    const v = (u - HOP_LAUNCH) / (HOP_LAND - HOP_LAUNCH);
    y = -height * 4 * v * (1 - v);
    k = -0.7 * give * Math.abs(1 - 2 * v) ** 1.5 * ease(0, 0.15, v);
  } else {
    const w = (u - HOP_LAND) / (1 - HOP_LAND);
    const settle = give * Math.exp(-4.5 * w) * Math.cos(TAU * 1.3 * w) * (1 - ease(0.8, 1, w));
    k = -0.7 * give + (settle + 0.7 * give) * ease(0, 0.1, w);
  }
  return { x: 0, y, turn: 0, ...squash(k) };
}
function aloft(u) {
  if (u <= HOP_LAUNCH || u >= HOP_LAND) return 0;
  const v = (u - HOP_LAUNCH) / (HOP_LAND - HOP_LAUNCH);
  return 4 * v * (1 - v);
}
function blink(t, at) {
  return 1 - 0.92 * pulse(t, at, at + 0.055, at + 0.09, at + 0.2);
}
function hops(t, list, give) {
  let body = REST, air = 0;
  for (const each of list) {
    const u = (t - each.start) / each.length;
    if (u <= 0 || u >= 1) continue;
    body = both(body, hop(u, each.height, give));
    air = Math.max(air, aloft(u));
  }
  return { body, air };
}
const landings = (list, from = 0) => list.map((each) => ({ at: from + each.start + each.length * HOP_LAND, effect: "dust" }));
const within = (cues, from, to) => cues.filter((cue) => cue.at > from && cue.at <= to);
function pick(seed, a, b, of) {
  let h = (seed ^ Math.imul(a + 1, 2654435761) ^ Math.imul(b + 1, 2246822507)) >>> 0;
  h = Math.imul(h ^ h >>> 15, 739982445);
  h ^= h >>> 12;
  return (h >>> 0) % of;
}
const BECOME = 0.92;
const RETURN = 0.72;
const SWAP = HOP_LAUNCH + 0.75 * (HOP_LAND - HOP_LAUNCH);
function change(u, height) {
  const round = clamp((u - HOP_LAUNCH) / (HOP_LAND - HOP_LAUNCH));
  const facing = u > HOP_LAUNCH && u < HOP_LAND ? Math.cos(TAU * round) : 1;
  return {
    body: both(hop(u, height, 0.15), { x: 0, y: 0, turn: 0, scaleX: 0.12 + 0.88 * Math.abs(facing), scaleY: 1 }),
    swapped: u >= SWAP,
    facing
  };
}
const facingEyes = (eyes, facing) => pair({ ...eyes, alpha: clamp((facing - 0.15) / 0.3) });
function become(kind, s, eyes) {
  const { body, swapped, facing } = change(s / BECOME, 23);
  return swapped ? { body, symbol: kind } : { body, eyes: facingEyes(eyes, facing) };
}
function comeBack(kind, s, eyes) {
  const { body, swapped, facing } = change(s / RETURN, 17);
  return swapped ? { body, eyes: facingEyes(eyes, facing) } : { body, symbol: kind };
}
const changeCues = (at, length, pop) => [
  ...pop ? [{ at: at + SWAP * length, effect: "pop" }] : [],
  { at: at + HOP_LAND * length, effect: "dust" }
];
const WIDE = { width: 1.05, height: 1.08 };
const ASK_HOLD = 6.4;
const ASK_PEEK = 1.7;
const ASK_PERIOD = BECOME + ASK_HOLD + RETURN + ASK_PEEK;
const ASK_BEAT_FIRST = 1;
const ASK_BEAT_EVERY = 2.1;
const ASK_HOPS = [
  { start: 0, length: 0.5, height: 11 },
  { start: 0.44, length: 0.42, height: 6 }
];
function askingSymbol(kind, s, vary) {
  if (s < ASK_BEAT_FIRST) return REST;
  const beat = Math.floor((s - ASK_BEAT_FIRST) / ASK_BEAT_EVERY);
  const local = s - ASK_BEAT_FIRST - beat * ASK_BEAT_EVERY;
  if ((beat + vary) % 2 === 0) return hops(local, ASK_HOPS).body;
  if (kind === "bang")
    return {
      x: 3.4 * pulse(local, 0, 0.05, 0.42, 0.56) * Math.sin(TAU * (local / 0.14)),
      y: 0,
      turn: 0,
      scaleX: 1,
      scaleY: 1
    };
  return {
    x: 0,
    y: 0,
    turn: 13 * pulse(local, 0, 0.1, 0.78, 0.98) * Math.sin(TAU * (local / 0.4)),
    scaleX: 1,
    scaleY: 1
  };
}
function lookingForYou(s) {
  const look = -0.42 * pulse(s, 0.2, 0.34, 0.62, 0.76) + 0.42 * pulse(s, 0.76, 0.9, 1.18, 1.32);
  return pair({ ...WIDE, x: look, height: WIDE.height * blink(s, 1.42) });
}
function asking(t, kind, seed = 0) {
  const cycle = Math.floor(Math.max(0, t) / ASK_PERIOD);
  const at = Math.max(0, t) - cycle * ASK_PERIOD;
  if (at < BECOME) return become(kind, at, WIDE);
  if (at < BECOME + ASK_HOLD) return { body: askingSymbol(kind, at - BECOME, pick(seed, cycle, 0, 2)), symbol: kind };
  if (at < BECOME + ASK_HOLD + RETURN) return comeBack(kind, at - BECOME - ASK_HOLD, WIDE);
  return { body: REST, eyes: lookingForYou(at - BECOME - ASK_HOLD - RETURN) };
}
function askingStill(kind) {
  return { body: REST, symbol: kind };
}
function askingCues(from, to, seed = 0) {
  const cues = [];
  for (let cycle = Math.floor(Math.max(0, from) / ASK_PERIOD); cycle * ASK_PERIOD < to; cycle++) {
    const start = cycle * ASK_PERIOD;
    cues.push(...changeCues(start, BECOME, true), ...changeCues(start + BECOME + ASK_HOLD, RETURN, false));
    for (let beat = 0; ASK_BEAT_FIRST + beat * ASK_BEAT_EVERY + 1 < ASK_HOLD; beat++)
      if ((beat + pick(seed, cycle, 0, 2)) % 2 === 0)
        cues.push(...landings(ASK_HOPS, start + BECOME + ASK_BEAT_FIRST + beat * ASK_BEAT_EVERY));
  }
  return within(cues, from, to);
}
const BEAT = 0.46;
const STARS = 3;
const SHOULDER_Y = 33;
const BUMP_X = 12;
const LAND_X = 30;
const HEAD_Y = 11;
const ARC = 35;
const FLIGHT = 2.3;
const TOP = FLIGHT / 2;
const ROUND_ARC = [0.92, 1, 1.08];
const TRICK_EVERY = 8;
const TRICK_FROM = 2;
const TRICK_TO = 6;
const TRICKS = [
  "smile",
  "check",
  "twirl",
  "high",
  "sky",
  "header",
  "halo",
  "tada",
  "orbit",
  "swirl",
  "spiral"
];
const ROUNDS = ["orbit", "swirl", "spiral"];
const FORMATIONS = ["halo", "tada", ...ROUNDS];
const beatsOf = (kind) => ROUNDS.includes(kind) ? [1, 7] : [TRICK_FROM, TRICK_TO];
const JUGGLE_BEATS = 16;
const JUGGLE_ASK_HOLD = 2.6;
const JUGGLE_PERIOD = JUGGLE_BEATS * BEAT + BECOME + JUGGLE_ASK_HOLD + RETURN;
const orders = /* @__PURE__ */ new Map();
function trickOf(round, seed) {
  if (round < 1) return void 0;
  const block = Math.floor((round - 1) / TRICKS.length);
  const key = `${seed}:${block}`;
  let order = orders.get(key);
  if (!order) {
    const random = mulberry32((seed ^ Math.imul(block + 1, 2654435761)) >>> 0);
    order = [...TRICKS];
    for (let index = order.length - 1; index > 0; index--) {
      const other = Math.floor(random() * (index + 1));
      [order[index], order[other]] = [order[other], order[index]];
    }
    const before = block > 0 ? trickOf(block * TRICKS.length, seed) : void 0;
    if (order[0] === before) [order[0], order[1]] = [order[1], order[0]];
    orders.set(key, order);
  }
  return order[(round - 1) % TRICKS.length];
}
function trickAt(q, seed) {
  const round = Math.floor(q / TRICK_EVERY);
  const local = q - round * TRICK_EVERY;
  const kind = trickOf(round, seed);
  if (!kind) return { kind, round, local, on: 0, s: 0 };
  const [from, to] = beatsOf(kind);
  return { kind, round, local, on: pulse(local, from, from + 0.7, to - 0.7, to), s: (local - from) * BEAT };
}
function flown(bumped, since, seed) {
  const way = bumped % 2 === 0 ? 1 : -1;
  const u = since / FLIGHT;
  const from = 50 - way * BUMP_X, to = 50 + way * LAND_X;
  const round = Math.floor(bumped / TRICK_EVERY);
  const local = bumped - round * TRICK_EVERY;
  const trick = trickOf(round, seed);
  if (trick === "header" && local === TRICK_FROM) {
    if (u < 0.5) {
      const a = u / 0.5;
      return { x: from + (50 - from) * a, y: SHOULDER_Y + (HEAD_Y - SHOULDER_Y) * a - 13 * 4 * a * (1 - a) };
    }
    const b = (u - 0.5) / 0.5;
    return { x: 50 + (to - 50) * b, y: HEAD_Y + (SHOULDER_Y - HEAD_Y) * b - 12 * 4 * b * (1 - b) };
  }
  const arc = ARC * ROUND_ARC[pick(seed, round, 5, ROUND_ARC.length)] * (trick === "high" && local >= TRICK_FROM && local < TRICK_TO ? 1.16 : 1) * (trick === "sky" && local === TRICK_FROM ? 1.8 : 1);
  return { x: from + (to - from) * u, y: SHOULDER_Y - arc * 4 * u * (1 - u) };
}
function juggled(star, q, seed) {
  const bumped = star + STARS * Math.floor((q - star) / STARS);
  const since = q - bumped;
  const way = bumped % 2 === 0 ? 1 : -1;
  if (since < FLIGHT)
    return { ...flown(bumped, since, seed), turn: way * 300 * (since / FLIGHT) + bumped * 40, scale: 1 };
  const w = (since - FLIGHT) / (STARS - FLIGHT);
  return {
    x: 50 + way * LAND_X - way * (LAND_X - BUMP_X) * w,
    y: SHOULDER_Y + 3 * Math.sin(Math.PI * w),
    turn: way * 300 - way * 100 * w + bumped * 40,
    scale: 1
  };
}
const roundAngle = (kind, star, s) => TAU * (s / (kind === "spiral" ? 0.8 : 0.9)) + star * TAU / STARS;
function ringed(angle, across, deep, middle, tilt) {
  const x = across * Math.cos(angle), y = deep * Math.sin(angle);
  return {
    x: 50 + x * Math.cos(tilt) - y * Math.sin(tilt),
    y: middle + x * Math.sin(tilt) + y * Math.cos(tilt),
    turn: angle * 180 / Math.PI,
    scale: 0.96 + 0.2 * Math.sin(angle),
    behind: Math.sin(angle) < 0
  };
}
const climbed = (s) => pulse(s, 0.35, 1.25, 1.45, 2.35);
function formation(kind, star, s) {
  if (kind === "halo") {
    const angle2 = TAU * (s / 0.85) + star * TAU / STARS;
    return {
      x: 50 + 22 * Math.cos(angle2),
      y: HEAD_Y - 6 + 6.5 * Math.sin(angle2),
      turn: angle2 * 180 / Math.PI,
      scale: 0.92 + 0.22 * Math.sin(angle2)
    };
  }
  if (kind === "tada") {
    return {
      x: 50 + (star - 1) * 27,
      y: HEAD_Y - 5 - (star === 1 ? 12 : 0),
      turn: s * 90,
      scale: 1.15 + 0.3 * pulse(s, 0.45, 0.7, 0.75, 1.1)
    };
  }
  const angle = roundAngle(kind, star, s);
  if (kind === "orbit") return ringed(angle, 44, 10, 55, -0.1);
  if (kind === "swirl") return ringed(angle, 44, 11, 53, 0.5 * Math.sin(TAU * (s / 2.6)));
  const up = climbed(s);
  const ring = ringed(angle, 44 - 20 * up, 10 - 3 * up, 56 - 54 * up, 0);
  return { ...ring, behind: ring.behind && up < 0.7 };
}
function stars(q, seed, out) {
  const trick = trickAt(q, seed);
  const held = trick.kind && FORMATIONS.includes(trick.kind) ? trick.on : 0;
  return Array.from({ length: STARS }, (_, star) => {
    if (q < star) return { x: 50, y: SHOULDER_Y, turn: 0, scale: 0 };
    let prop = juggled(star, q, seed);
    if (held > 0) {
      const to = formation(trick.kind, star, trick.s);
      prop = {
        x: prop.x + (to.x - prop.x) * held,
        y: prop.y + (to.y - prop.y) * held,
        turn: prop.turn + (to.turn - prop.turn) * held,
        scale: prop.scale + (to.scale - prop.scale) * held,
        // It goes behind once it is on its way round, where the ring's far side is clear of the figure.
        behind: Boolean(to.behind) && held > 0.6
      };
    }
    return { ...prop, scale: prop.scale * out * ease(star, star + 0.6, q) };
  });
}
const lookAt = (x, y) => ({
  x: clamp((x - 50) / 55, -0.5, 0.5),
  y: clamp((y - 42) / 78, -0.64, 0.2)
});
const mixEyes = (from, to, w) => from.map((eye, index) => {
  const other = to[index];
  const mixed = { ...eye };
  for (const key of Object.keys(eye)) mixed[key] = eye[key] + (other[key] - eye[key]) * w;
  return mixed;
});
const GAZES = ["sweep", "follow", "top", "member", "sides"];
const PHRASE = 4;
function gazeOf(phrase, seed) {
  const drawn = (of) => pick(seed, of, 7, GAZES.length);
  let index = drawn(phrase);
  if (phrase > 0 && index === drawn(phrase - 1)) index = (index + 1) % GAZES.length;
  return GAZES[index];
}
function gazed(kind, q, phrase, seed) {
  const local = q - phrase * PHRASE;
  const open = blink(local * BEAT, (0.8 + 0.022 * pick(seed, phrase, 10, 100)) * BEAT);
  if (kind === "sweep")
    return {
      ...EYE,
      x: 0.44 * Math.sin(Math.PI * (q - TOP + 0.1)),
      y: -(0.42 + 0.12 * Math.cos(TAU * (q - TOP))),
      height: 1.04 * open
    };
  if (kind === "follow") {
    const star = juggled(pick(seed, phrase, 8, STARS), q, seed);
    return { ...EYE, ...lookAt(50 + (star.x - 50) * 1.25, star.y - 6), height: 1.05 * open };
  }
  if (kind === "top") return { ...EYE, x: 0.1 * Math.sin(Math.PI * q / 2), y: -0.56, height: 1.06 * open };
  if (kind === "member")
    return { ...EYE, y: 0.03, height: blink(local * BEAT, 1.9 * BEAT) };
  const first = pick(seed, phrase, 9, 2) ? 1 : -1;
  return { ...EYE, x: first * 0.44 * (1 - 2 * ease(1.7, 2.3, local)), y: -0.1, height: open };
}
function gazing(q, seed) {
  const phrase = Math.floor(q / PHRASE);
  const now = gazed(gazeOf(phrase, seed), q, phrase, seed);
  const settled = ease(0, 0.8, q - phrase * PHRASE);
  if (phrase === 0 || settled >= 1) return now;
  const before = gazed(gazeOf(phrase - 1, seed), q, phrase - 1, seed);
  return mixEyes([before, before], [now, now], settled)[0];
}
function juggling(q, seed, on) {
  const trick = trickAt(q, seed);
  const { kind, local, s } = trick;
  const held = kind && FORMATIONS.includes(kind) ? trick.on : 0;
  const bounce = on * (1 - held);
  const side = -Math.cos(Math.PI * q) * bounce;
  const up = Math.abs(Math.sin(Math.PI * q)) ** 1.3 * bounce;
  let body = {
    x: 2.4 * side,
    y: -(3.4 + (kind === "high" ? 2.2 * trick.on : 0)) * up,
    turn: 4 * side,
    ...squash(0.06 * (1 - up) * bounce)
  };
  const gaze = gazing(q, seed);
  let eyes = pair({ ...gaze, x: gaze.x * on, y: gaze.y * on, width: 1 + 0.03 * on });
  if (kind === "smile") eyes = mixEyes(eyes, pair({ ...eyes[0], smile: 1 }), trick.on);
  else if (kind === "check") {
    const down = pulse(local, TRICK_FROM, TRICK_FROM + 0.6, TRICK_TO - 1.2, TRICK_TO - 0.4);
    eyes = mixEyes(eyes, pair({ height: blink(local * BEAT, 3.6 * BEAT) }), down);
  } else if (kind === "twirl") {
    const turned = change((local - 3) / 2, 12);
    body = both(body, turned.body);
    eyes = mixEyes(eyes, pair({ ...eyes[0], alpha: 0 }), 1 - clamp((turned.facing - 0.15) / 0.3));
  } else if (kind === "sky" || kind === "header") {
    const thrown = trick.round * TRICK_EVERY + TRICK_FROM;
    const watched = pulse(local, TRICK_FROM + 0.1, TRICK_FROM + 0.5, TRICK_FROM + FLIGHT - 0.4, TRICK_FROM + FLIGHT);
    const star = flown(thrown, clamp(q - thrown, 0, FLIGHT), seed);
    eyes = mixEyes(eyes, pair({ ...lookAt(star.x, star.y), width: 1.07, height: 1.12 }), watched);
    const hopAt = kind === "header" ? TRICK_FROM + TOP - 0.3 : TRICK_FROM + FLIGHT - 0.15;
    body = both(body, hop((local - hopAt) / 1.1, kind === "header" ? 9 : 7));
  } else if (kind === "halo") {
    const rock = Math.sin(TAU * (s / 0.85)) * held;
    body = both(body, { x: 1.4 * rock, y: 0, turn: 3 * rock, scaleX: 1, scaleY: 1 });
    eyes = mixEyes(eyes, pair({ smile: 1 }), held);
  } else if (kind === "tada") {
    body = both(body, hop((s - 0.3) / 0.7, 11));
    eyes = mixEyes(eyes, pair({ width: 1.06, height: 1.12, smile: pulse(s, 0.75, 0.95, 1.45, 1.7) }), held);
  } else if (kind && ROUNDS.includes(kind)) {
    const across = Math.cos(roundAngle(kind, 0, s));
    const tilt = kind === "swirl" ? 0.5 * Math.sin(TAU * (s / 2.6)) : 0;
    const up2 = kind === "spiral" ? climbed(s) : 0;
    body = both(body, {
      x: 1.5 * across * held,
      y: 0,
      turn: (2.2 * across + 9 * tilt) * held,
      ...squash(-0.05 * up2 * held)
    });
    if (kind === "spiral") body = both(body, hop((s - 2.2) / 0.62, 9));
    const watching = kind === "spiral" ? { ...lookAt(50 + 30 * across, 56 - 54 * up2), width: 1.05, height: 1.04 + 0.08 * up2 } : { x: 0.46 * across, y: 0.1 + 0.16 * tilt * across, height: 1.03, smile: kind === "swirl" ? 1 : 0 };
    eyes = mixEyes(eyes, pair(watching), held);
  }
  return { body, eyes };
}
function workAt(t, ask) {
  if (!ask) return { cycle: 0, at: Math.max(0, t) };
  const cycle = Math.floor(Math.max(0, t) / JUGGLE_PERIOD);
  return { cycle, at: Math.max(0, t) - cycle * JUGGLE_PERIOD };
}
function working(t, seed = 0, ask) {
  const { cycle, at } = workAt(t, ask);
  const q = at / BEAT;
  const on = ease(0, 1.4, q) * (ask ? 1 - ease(JUGGLE_BEATS - 1.4, JUGGLE_BEATS - 0.2, q) : 1);
  if (!ask || q < JUGGLE_BEATS) return { ...juggling(q, seed + cycle, on), props: stars(q, seed + cycle, on) };
  const s = at - JUGGLE_BEATS * BEAT;
  if (s < BECOME) return become(ask, s, WIDE);
  if (s < BECOME + JUGGLE_ASK_HOLD) return { body: askingSymbol(ask, s - BECOME, 0), symbol: ask };
  return comeBack(ask, s - BECOME - JUGGLE_ASK_HOLD, {});
}
function workingTrick(t, seed = 0) {
  const trick = trickAt(Math.max(0, t) / BEAT, seed);
  return trick.on > 0 ? trick.kind : void 0;
}
function workingStill() {
  return {
    body: REST,
    eyes: pair({ y: -0.5 }),
    props: [0.22, 0.5, 0.78].map((u) => ({
      x: 50 - LAND_X + 2 * LAND_X * u,
      y: SHOULDER_Y - ARC * 4 * u * (1 - u),
      turn: u * 90,
      scale: 1
    }))
  };
}
function workingCues(from, to, seed = 0, ask) {
  const cues = [];
  const period = ask ? JUGGLE_PERIOD : TRICK_EVERY * BEAT;
  for (let cycle = Math.floor(Math.max(0, from) / period); cycle * period < to; cycle++) {
    const start = cycle * period;
    const rounds = ask ? JUGGLE_BEATS / TRICK_EVERY : 1;
    for (let round = 0; round < rounds; round++) {
      const trick = trickOf(ask ? round : cycle, ask ? seed + cycle : seed);
      const at = (beats) => start + (round * TRICK_EVERY + beats) * BEAT;
      if (trick === "twirl") cues.push({ at: at(3 + 2 * HOP_LAND), effect: "dust" });
      else if (trick === "tada")
        cues.push(
          { at: at(TRICK_FROM) + 0.55, effect: "twinkle" },
          { at: at(TRICK_FROM) + 0.8, effect: "twinkle" }
        );
    }
    if (ask) {
      const asks = start + JUGGLE_BEATS * BEAT;
      cues.push(...changeCues(asks, BECOME, true), ...changeCues(asks + BECOME + JUGGLE_ASK_HOLD, RETURN, false));
      cues.push(...landings(ASK_HOPS, asks + BECOME + ASK_BEAT_FIRST));
    }
  }
  return within(cues, from, to);
}
const WRITE_SPELL = 5.2;
const WRITE_ASK_HOLD = 2.4;
const WRITE_PERIOD = WRITE_SPELL + BECOME + WRITE_ASK_HOLD + RETURN;
function writingAsk(t, ask) {
  const at = Math.max(0, t) % WRITE_PERIOD;
  if (at < WRITE_SPELL) return { body: REST };
  const s = at - WRITE_SPELL;
  if (s < BECOME) {
    const { body: body2, swapped: swapped2 } = change(s / BECOME, 20);
    return swapped2 ? { body: body2, symbol: ask } : { body: body2 };
  }
  if (s < BECOME + WRITE_ASK_HOLD) return { body: askingSymbol(ask, s - BECOME, 0), symbol: ask };
  const { body, swapped } = change((s - BECOME - WRITE_ASK_HOLD) / RETURN, 15);
  return swapped ? { body } : { body, symbol: ask };
}
function writingAskCues(from, to) {
  const cues = [];
  for (let cycle = Math.floor(Math.max(0, from) / WRITE_PERIOD); cycle * WRITE_PERIOD < to; cycle++) {
    const asks = cycle * WRITE_PERIOD + WRITE_SPELL;
    cues.push(...changeCues(asks, BECOME, true), ...changeCues(asks + BECOME + WRITE_ASK_HOLD, RETURN, false));
    cues.push(...landings(ASK_HOPS, asks + BECOME + ASK_BEAT_FIRST));
  }
  return within(cues, from, to);
}
const DOT_EVERY = 1.26;
function hoppingDots(dots, t) {
  return dots.map((dot, index) => {
    const since = t - 0.42 - index * 0.17;
    const u = since < 0 ? 0 : since % DOT_EVERY / 0.62;
    const body = hop(u, 15, 0.16);
    const lit = u > 0 && u < 1 ? 1 - ease(0.72, 1, u) : 0;
    return {
      x: dot.x,
      y: dot.y + body.y + (1 - body.scaleY) * dot.r,
      r: dot.r > 0 ? 6.9 * (dot.r / Math.max(dot.r, 6.5)) : 0,
      alpha: 0.5 + 0.5 * lit,
      scaleX: body.scaleX,
      scaleY: body.scaleY
    };
  });
}
const IDLE_OPENING = 2.2;
function idleOpening(t) {
  const up = pulse(t, 0.45, 0.66, 1.12, 1.4);
  const open = 0.08 + 0.92 * ease(0.08, 0.26, t) + 0.1 * pulse(t, 0.2, 0.3, 0.34, 0.5);
  return pair({ x: 0.1 * up, y: -0.36 * up, height: open * blink(t, 1.8) });
}
const MOMENT_LENGTH = {
  cheer: 3.6,
  hooray: 1.5,
  stretch: 1,
  sway: 1.3,
  skip: 0.56,
  blink: 0.26,
  blinks: 0.62,
  left: 1.25,
  right: 1.25,
  up: 1.35,
  smile: 1.3
};
const HOORAY = [
  { start: 0.04, length: 0.64, height: 19 },
  { start: 0.64, length: 0.46, height: 9 }
];
const CHEER = [
  { start: 0.04, length: 0.66, height: 19 },
  { start: 0.68, length: 0.48, height: 10 }
];
const TWIRL = { start: 1.24, length: 0.86, height: 25 };
function moment(kind, t) {
  if (kind === "cheer") {
    const { body } = hops(t, CHEER);
    const u = (t - TWIRL.start) / TWIRL.length;
    const round = clamp((u - HOP_LAUNCH) / (HOP_LAND - HOP_LAUNCH));
    const facing = u > HOP_LAUNCH && u < HOP_LAND ? Math.cos(TAU * round) : 1;
    const rock = pulse(t, 2.14, 2.34, 2.96, 3.2) * Math.sin(TAU * ((t - 2.14) / 0.5));
    const twirl = both(hop(u, TWIRL.height, 0.15), {
      x: 2.2 * rock,
      y: 0,
      turn: 6 * rock,
      scaleX: 0.16 + 0.84 * Math.abs(facing),
      scaleY: 1
    });
    return {
      body: both(body, twirl),
      // Its back has no eyes.
      eyes: pair({
        smile: pulse(t, 0.06, 0.2, 3.1, 3.34),
        alpha: clamp((facing - 0.15) / 0.3),
        height: blink(t, 3.4)
      })
    };
  }
  if (kind === "hooray") return { body: hops(t, HOORAY).body, eyes: pair({ smile: pulse(t, 0.06, 0.2, 1.08, 1.34) }) };
  if (kind === "skip") return { body: hop(t / MOMENT_LENGTH.skip, 8, 0.11) };
  if (kind === "stretch") {
    const up = pulse(t, 0, 0.34, 0.5, 0.78);
    const settle = 0.03 * Math.exp(-6 * Math.max(0, t - 0.78)) * Math.sin(TAU * 3 * Math.max(0, t - 0.78));
    return { body: { x: 0, y: 0, turn: 0, ...squash(-0.075 * up + settle) } };
  }
  if (kind === "sway") {
    const amount = pulse(t, 0, 0.3, 0.95, 1.3);
    const swing = amount * Math.sin(TAU * (t / 0.65));
    return { body: { x: 1.6 * swing, y: 0, turn: 4.5 * swing, scaleX: 1, scaleY: 1 } };
  }
  if (kind === "blink") return { body: REST, eyes: pair({ height: blink(t, 0.02) }) };
  if (kind === "blinks") return { body: REST, eyes: pair({ height: blink(t, 0.02) * blink(t, 0.36) }) };
  if (kind === "smile") return { body: REST, eyes: pair({ smile: pulse(t, 0, 0.16, 1.02, 1.3) }) };
  if (kind === "up") {
    const away2 = pulse(t, 0, 0.2, 0.95, 1.2);
    return { body: REST, eyes: pair({ x: 0.08 * away2, y: -0.4 * away2, height: blink(t, 1.12) }) };
  }
  const side = kind === "left" ? -1 : 1;
  const away = pulse(t, 0, 0.16, 0.86, 1.06);
  const follow = pulse(t, 0.08, 0.34, 0.9, 1.2);
  return {
    body: { x: 1.4 * side * follow, y: 0, turn: 3 * side * follow, scaleX: 1, scaleY: 1 },
    eyes: pair({ x: 0.42 * side * away, height: blink(t, 0.98) })
  };
}
function momentCues(kind, from, to) {
  const cues = kind === "cheer" ? [
    { at: 0.3, effect: "sparkles" },
    ...landings(CHEER.slice(0, 1)),
    { at: TWIRL.start + TWIRL.length * 0.42, effect: "shower" },
    ...landings([TWIRL]),
    { at: 2.3, effect: "twinkle" },
    { at: 2.62, effect: "twinkle" },
    { at: 2.94, effect: "twinkle" }
  ] : kind === "hooray" ? [{ at: 0.3, effect: "sparkles" }, ...landings(HOORAY.slice(0, 1))] : [];
  return within(cues, from, to);
}
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function idleLife(seed) {
  return { random: mulberry32(seed) };
}
const IDLE_MOVES = [
  ["blink", 0.26],
  ["blinks", 0.1],
  ["left", 0.11],
  ["right", 0.11],
  ["up", 0.08],
  ["smile", 0.07],
  ["stretch", 0.1],
  ["sway", 0.09],
  ["skip", 0.08]
];
function nextIdle(life) {
  let roll = life.random();
  const wait = 4 + 9 * life.random();
  for (const [kind, share] of IDLE_MOVES) {
    roll -= share;
    if (roll < 0) return { wait, kind };
  }
  return { wait, kind: "blink" };
}
export {
  BECOME,
  GAZES,
  HOP_LAND,
  HOP_LAUNCH,
  IDLE_OPENING,
  MOMENT_LENGTH,
  REST,
  RETURN,
  TRICKS,
  asking,
  askingCues,
  askingStill,
  both,
  gazeOf,
  hop,
  hoppingDots,
  idleLife,
  idleOpening,
  moment,
  momentCues,
  nextIdle,
  openEyes,
  trickOf,
  working,
  workingCues,
  workingStill,
  workingTrick,
  writingAsk,
  writingAskCues
};
