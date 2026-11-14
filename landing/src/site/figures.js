/* The app's figures, on this site. A figure here is what it is in the web client: the app's own artwork painted
   in its own shade (public/cast/v3, made with the app's painter), eyes drawn on top, and everything it does taken
   from the app's own act code (vendor/figure-acts.js): the eyes of a figure at rest, the three stars it juggles
   while it works, its eyes on a screen while it uses its computer, the "?" it becomes in its own colour when it
   needs you, the cheer when work is done. This file is the small part the app keeps in figure-motion.ts: it
   puts each frame's pose on the page. Nothing here invents motion. */
import { atComputerFrame } from "./vendor/at-computer-motion.js";
import { MOMENT_LENGTH, REST, asking, askingCues, askingStill, both, idleLife, idleOpening, moment, momentCues, nextIdle, openEyes, working, workingCues, workingStill } from "./vendor/figure-acts.js";
import { COLOURS, FACES } from "./figure-data.js";

const NS = "http://www.w3.org/2000/svg";
/* the stars' colours, the pace of a figure that works or asks, and the effects' easing: as in figure-motion.ts */
const ACCENTS = ["#fcb51b", "#fa59ac", "#3faff3", "#0fbd59", "#a145f7", "#f96e2d"];
const PACE = 0.85;
const EFFECTS_GAP = 0.5;
const EASE_OUT = "cubic-bezier(0.2, 0.7, 0.2, 1)";
const CENTRED = "translate(-50%, -50%)";
const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
const round = (value, places = 2) => Number(value.toFixed(places));
const el = (name, attrs = {}) => { const node = document.createElementNS(NS, name); for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v); return node; };
const hash = (text) => { let h = 2166136261; for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };

const figures = new Map();

function mount(host) {
  const id = host.dataset.fig, faces = FACES[id];
  const canvas = host.querySelector(".x-cv");
  if (!faces || !canvas) return undefined;
  const svg = canvas.querySelector("svg"), picture = canvas.querySelector("img");
  svg.replaceChildren();
  const eyes = faces.map(() => { const pill = el("rect", { fill: "#fff" }), arch = el("path", { fill: "none", stroke: "#fff", "stroke-linecap": "round" }); svg.append(pill, arch); return { pill, arch }; });
  const colour = COLOURS[id];
  const symbols = {
    question: el("g", { fill: colour, stroke: "none" }),
    bang: el("g", { fill: colour, stroke: "none" }),
  };
  symbols.question.append(el("path", { d: "M34.02 31.4A16.5 16.5 0 1 1 62.03 46.79Q52.5 52.5 50.5 62", fill: "none", stroke: colour, "stroke-width": 15.5, "stroke-linecap": "round", "stroke-linejoin": "round" }), el("circle", { cx: 50.5, cy: 79.5, r: 9.3 }));
  symbols.bang.append(el("rect", { x: 41.25, y: 12, width: 17.5, height: 48.5, rx: 8.75 }), el("circle", { cx: 50, cy: 78, r: 9.8 }));
  for (const mark of Object.values(symbols)) { mark.style.display = "none"; svg.append(mark); }
  const fx = document.createElement("span");
  fx.className = "x-fx";
  host.append(fx);
  const seed = hash(`${host.dataset.seed || ""}${id}${figures.size}`);
  const figure = {
    host, id, colour, canvas, picture, eyes, faces, symbols, fx, seed,
    spacing: faces[1].x - faces[0].x, height: (faces[0].height + faces[1].height) / 2,
    activity: host.dataset.act || "Idle", ask: host.dataset.ask || undefined,
    since: performance.now(), last: performance.now(), cued: 0, posed: null, drawn: "", shownSymbol: null,
    props: null, propsPosed: [], propsSide: 0, side: 0,
    life: idleLife(seed ^ Math.floor(Math.random() * 2 ** 32)), next: null, idle: null, moment: null,
    /* what the figure is doing from now on */
    set(activity, ask) {
      if (activity === figure.activity && ask === figure.ask) return;
      figure.activity = activity; figure.ask = ask; figure.since = performance.now(); figure.cued = 0;
      figure.idle = null; figure.next = null;
      frame(figure, performance.now());
    },
    /* a short act over whatever it is doing: the cheer when its work is done */
    play(kind) { if (!quiet) figure.moment = { kind, t: 0, cued: 0 }; },
  };
  figures.set(host, figure);
  frame(figure, performance.now());
  return figure;
}

/* What the figure does this frame (figure-motion.ts `acting`), and the effects that go off on the way. */
function acting(figure, elapsed) {
  const { activity, seed, ask } = figure;
  if (quiet) {
    if (activity === "AtComputer") return ask ? askingStill(ask) : atComputer(figure, atComputerFrame(0, seed, true));
    if (activity === "Waiting") return askingStill(ask ?? "bang");
    if (activity === "Working") return workingStill();
    return { body: REST, eyes: openEyes() };
  }
  const effects = [];
  let act = { body: REST };
  const since = elapsed - figure.cued > EFFECTS_GAP || elapsed < figure.cued ? elapsed : figure.cued;
  if (activity === "Waiting") {
    act = asking(elapsed * PACE, ask ?? "bang", seed);
    for (const cue of askingCues(since * PACE, elapsed * PACE, seed)) effects.push(cue.effect);
  } else if (activity === "Working") {
    act = working(elapsed * PACE, seed, ask);
    for (const cue of workingCues(since * PACE, elapsed * PACE, seed, ask)) effects.push(cue.effect);
  } else if (activity === "AtComputer") act = atComputer(figure, atComputerFrame(elapsed, seed, false));
  else act.eyes = idleOpening(elapsed);
  figure.cued = elapsed;
  if (figure.idle) {
    const moved = moment(figure.idle.kind, figure.idle.t);
    if (figure.side >= 40) act.body = both(act.body, moved.body);
    if (moved.eyes) act.eyes = moved.eyes;
  }
  const playing = figure.moment;
  if (playing) {
    const played = moment(playing.kind, playing.t);
    act.body = both(act.body, played.body);
    if (played.eyes && act.eyes) act.eyes = played.eyes;
    for (const cue of momentCues(playing.kind, playing.cued, playing.t)) effects.push(cue.effect);
    playing.cued = playing.t;
  }
  for (const effect of effects) burst(figure, effect);
  return act;
}

/* Using its computer: the eyes dart, kept inside the figure, and now and then a small lean toward the screen. */
function atComputer(figure, desk) {
  const [left, right] = figure.faces;
  const lowest = -Math.max(0, (left.x - 18) / figure.spacing), highest = Math.max(0, (82 - right.x) / figure.spacing);
  const eye = (face) => ({ ...face, x: Math.min(highest, Math.max(lowest, face.x)), y: face.y + 0.12 * desk.lean, smile: 0 });
  return { body: { x: 0, y: round(1.8 * desk.lean, 2), turn: 0, scaleX: 1 + 0.03 * desk.lean, scaleY: 1 - 0.035 * desk.lean }, eyes: [eye(desk.face[0]), eye(desk.face[1])] };
}

/* One frame: the idle figure's own clock, then the pose on the page. */
function frame(figure, now, measured = false) {
  const passed = Math.min(0.1, Math.max(0, (now - figure.last) / 1000));
  figure.last = now;
  if (!measured) figure.side = figure.host.clientWidth;
  if (!quiet && figure.activity === "Idle") {
    if (figure.idle) {
      figure.idle.t += passed;
      if (figure.idle.t >= MOMENT_LENGTH[figure.idle.kind]) figure.idle = null;
    } else if (!figure.next) { const drawn = nextIdle(figure.life); figure.next = { at: now + drawn.wait * 1000, kind: drawn.kind }; }
    else if (now >= figure.next.at) { figure.idle = { kind: figure.next.kind, t: 0 }; figure.next = null; }
  }
  if (figure.moment) figure.moment.t += passed;
  const act = acting(figure, (now - figure.since) / 1000);
  if (figure.moment && figure.moment.t >= MOMENT_LENGTH[figure.moment.kind]) figure.moment = null;
  place(figure, act);
  face(figure, act);
  juggle(figure, act.props);
}

/* The body's pose: a transform on the figure's layer, about its feet. */
function place(figure, { body }) {
  const still = body.x === 0 && body.y === 0 && body.turn === 0 && body.scaleX === 1 && body.scaleY === 1;
  const posed = still ? "" : `translate(${round(body.x)}%, ${round(body.y)}%) rotate(${round(body.turn)}deg) scale(${round(body.scaleX, 3)}, ${round(body.scaleY, 3)})`;
  if (posed !== figure.posed) { figure.canvas.style.transform = posed; figure.posed = posed; }
}

/* The eyes (a pill, or from `smile` 0.5 up an arch that rises into a smile), or the symbol the figure has become. */
function face(figure, act) {
  const symbol = act.symbol ?? null;
  if (symbol !== figure.shownSymbol) {
    figure.shownSymbol = symbol;
    figure.picture.style.visibility = symbol ? "hidden" : "";
    for (const [kind, mark] of Object.entries(figure.symbols)) mark.style.display = kind === symbol ? "" : "none";
    figure.drawn = "";
  }
  const poses = symbol ? [] : act.eyes ?? openEyes();
  const drawn = poses.map((p) => [p.x, p.y, p.width, p.height, p.rotation, p.alpha, p.smile].map((n) => n.toFixed(3)).join()).join("|");
  if (drawn === figure.drawn) return;
  figure.drawn = drawn;
  figure.eyes.forEach(({ pill, arch }, index) => {
    const pose = poses[index], eye = figure.faces[index];
    if (!pose || pose.alpha <= 0) { pill.style.display = arch.style.display = "none"; return; }
    const x = eye.x + pose.x * figure.spacing, y = eye.y + pose.y * figure.height;
    const width = Math.max(0.2, eye.width * pose.width), tall = Math.max(0.2, eye.height * pose.height), rotation = eye.rotation + pose.rotation;
    const at = `translate(${round(x)} ${round(y)}) rotate(${round(rotation)})`;
    if (pose.smile <= 0.5) {
      const high = Math.max(0.2, tall * (1 - 1.7 * pose.smile));
      for (const [k, v] of Object.entries({ x: -width / 2, y: -high / 2, width, height: high, rx: Math.min(width, high) / 2 })) pill.setAttribute(k, round(v, 3));
      pill.setAttribute("transform", at); pill.setAttribute("opacity", round(pose.alpha, 3));
      pill.style.display = ""; arch.style.display = "none";
      return;
    }
    const rise = (pose.smile - 0.5) * 2, stroke = tall * 0.15 + (eye.width * 0.62 - tall * 0.15) * rise;
    const reach = (width - stroke) / 2 + (figure.spacing * 0.31 - (width - stroke) / 2) * rise, sag = Math.max(0.05, rise * reach * 1.05);
    arch.setAttribute("d", `M${round(-reach, 3)} ${round(sag / 2, 3)}A${round(reach, 3)} ${round(sag, 3)} 0 0 1 ${round(reach, 3)} ${round(sag / 2, 3)}`);
    arch.setAttribute("stroke-width", round(stroke, 3)); arch.setAttribute("transform", at); arch.setAttribute("opacity", round(pose.alpha, 3));
    arch.style.display = ""; pill.style.display = "none";
  });
}

/* The stars a working figure juggles: three small stars over the figure, each a transform on its own element. */
function juggle(figure, props) {
  const side = figure.side;
  if (side < 30 || (!props && !figure.props)) return;
  if (!figure.props) {
    const colours = ACCENTS.filter((colour) => colour !== figure.colour.toLowerCase());
    figure.props = (props ?? []).map((_, index) => {
      const star = document.createElement("span");
      star.className = "x-bit x-spark x-prop";
      star.style.setProperty("--bit", colours[(figure.seed + index * 2) % colours.length]);
      figure.fx.append(star);
      return star;
    });
  }
  if (figure.propsSide !== side) {
    figure.propsSide = side;
    const size = `${round(Math.max(7, side * 0.24), 1)}px`;
    for (const star of figure.props) star.style.width = star.style.height = size;
  }
  figure.props.forEach((star, index) => {
    const prop = props?.[index];
    const at = (value) => round(((value / 100) * 1.12 - 0.06) * side, 1);
    const shown = prop && prop.scale > 0.001;
    const transform = shown ? `translate(${at(prop.x)}px, ${at(prop.y)}px) ${CENTRED} rotate(${round(prop.turn, 0)}deg) scale(${round(prop.scale, 3)})` : "scale(0)";
    const behind = Boolean(shown && prop.behind);
    const posed = `${transform}${behind ? " behind" : ""}`;
    if (posed !== figure.propsPosed[index]) { star.style.transform = transform; star.classList.toggle("is-behind", behind); figure.propsPosed[index] = posed; }
  });
}

/* The effects: a few small shapes that fly and fade, each gone when its animation ends. */
function burst(figure, effect) {
  const side = figure.side;
  if (side < 30 || typeof figure.host.animate !== "function") return;
  const fly = (className, at, size, frames, timing, colour) => {
    const bit = document.createElement("span");
    bit.className = `x-bit ${className}`;
    bit.style.left = `${at[0]}px`; bit.style.top = `${at[1]}px`; bit.style.width = `${size[0]}px`; bit.style.height = `${size[1]}px`;
    if (colour) bit.style.setProperty("--bit", colour);
    figure.fx.append(bit);
    const animation = bit.animate(frames, { fill: "both", easing: EASE_OUT, ...timing });
    animation.onfinish = animation.oncancel = () => bit.remove();
  };
  const star = (x, y, size, duration, delay, sink, colour) => fly("x-spark x-glow", [side * 0.5, side * 0.46], [size, size], [
    { transform: `${CENTRED} translate(${x * 0.3}px, ${y * 0.3}px) scale(0) rotate(0deg)` },
    { transform: `${CENTRED} translate(${x * 0.88}px, ${y * 0.88}px) scale(1) rotate(70deg)`, offset: 0.4 },
    { transform: `${CENTRED} translate(${x * 0.97}px, ${y * 0.97 + sink * 0.4}px) scale(0.9) rotate(105deg)`, offset: 0.72 },
    { transform: `${CENTRED} translate(${x}px, ${y + sink}px) scale(0) rotate(150deg)` },
  ], { duration, delay }, colour);
  if (effect === "dust") {
    const puff = Math.max(4, side * 0.11);
    for (const way of [-1, 1]) fly("x-dust", [side * (0.5 + way * 0.36), side * 0.93], [puff, puff], [
      { transform: `${CENTRED} scale(0.4)`, opacity: 0.7 },
      { transform: `${CENTRED} translate(${way * side * 0.2}px, ${-side * 0.07}px) scale(1.5)`, opacity: 0 },
    ], { duration: 460 });
  } else if (effect === "pop") {
    for (let index = 0; index < 5; index++) {
      const angle = ((index * 72 - 20) * Math.PI) / 180, reach = side * (0.56 + 0.1 * (index % 2));
      star(Math.sin(angle) * reach, -Math.cos(angle) * reach, Math.max(6, side * 0.18), 620, index * 14, 0, figure.colour);
    }
  } else if (effect === "sparkles") {
    for (let index = 0; index < 7; index++) {
      const angle = ((-120 + index * 40 + (index % 2 ? 9 : -7)) * Math.PI) / 180, reach = side * (0.6 + 0.14 * (index % 2));
      star(Math.sin(angle) * reach, -Math.cos(angle) * reach, Math.max(7, side * (0.2 + 0.04 * (index % 3))), 760 + index * 24, index * 16, 0, ACCENTS[index % ACCENTS.length]);
    }
  } else if (effect === "shower") {
    for (let index = 0; index < 10; index++) {
      const angle = ((index * 36 + 14) * Math.PI) / 180, reach = side * (0.72 + 0.16 * (index % 3 === 0 ? 1 : 0));
      star(Math.sin(angle) * reach, -Math.cos(angle) * reach * 0.86, Math.max(8, side * (0.23 + 0.06 * (index % 2))), 1250 + index * 30, index * 26, side * 0.1, ACCENTS[(index + 2) % ACCENTS.length]);
    }
  } else {
    const way = Math.random() < 0.5 ? -1 : 1, size = Math.max(8, side * 0.24);
    fly("x-spark x-glow", [side * (0.5 + way * (0.44 + 0.16 * Math.random())), side * (0.1 + 0.4 * Math.random())], [size, size], [
      { transform: `${CENTRED} translateY(${size * 0.5}px) scale(0) rotate(-40deg)` },
      { transform: `${CENTRED} scale(1.25) rotate(10deg)`, offset: 0.3 },
      { transform: `${CENTRED} scale(1) rotate(25deg)`, offset: 0.5 },
      { transform: `${CENTRED} translateY(${-size * 0.3}px) scale(0) rotate(90deg)` },
    ], { duration: 720 });
  }
}

/* Which figures move: those inside a root that is on screen. One loop for all of them. */
const running = new Set();
let ticking = 0;
const loop = (now) => {
  ticking = 0;
  /* first every figure that shows is measured, then every one is posed: one layout a frame, however many figures */
  const showing = [];
  for (const root of running) for (const host of root.querySelectorAll(".x-fg[data-fig]")) {
    const figure = figures.get(host);
    if (!figure || host.offsetParent === null) continue;
    figure.side = host.clientWidth;
    showing.push(figure);
  }
  for (const figure of showing) frame(figure, now, true);
  if (running.size) ticking = requestAnimationFrame(loop);
};

/** Makes every figure under `root` (its markup is already there) and returns them. */
export function mountFigures(root = document) {
  return [...root.querySelectorAll(".x-fg[data-fig]")].map((host) => figures.get(host) ?? mount(host)).filter(Boolean);
}
/** The figure made from this element, or the one inside it. */
export const figureOf = (node) => (node ? figures.get(node.matches?.(".x-fg") ? node : node.querySelector(".x-fg[data-fig]")) : undefined);
/** Lets the figures under `root` move, or rest. */
export function runFigures(root, on) {
  if (quiet) return;
  if (on) running.add(root); else running.delete(root);
  root.classList.toggle("is-live", on);
  if (running.size && !ticking) ticking = requestAnimationFrame(loop);
}
