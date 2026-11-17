import { QIcon } from "../bricks/icons.js";
import { mountFigures, runFigures, figureOf } from "../bricks/figures.js";
import { PALETTE } from "../bricks/figure-data.js";

const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const S16 = 60 / 104 / 4, SWING = 0.028;
const APP = "https://app.qorpera.com";
const kr = (n) => `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} kr.`;
const EM = (name) => QIcon.emblem(name, 44);

const sound = { on: false, ctx: null, buf: null };
async function soundOn() {
  sound.ctx ??= new (window.AudioContext || window.webkitAudioContext)();
  if (!sound.buf) sound.buf = await fetch("/snd/snap.mp3").then((r) => r.arrayBuffer()).then((b) => sound.ctx.decodeAudioData(b)).catch(() => null);
  await sound.ctx.resume();
}
function snap(rate = 1, gain = 0.5) {
  if (!sound.on || !sound.buf || document.hidden) return;
  const src = sound.ctx.createBufferSource(), g = sound.ctx.createGain();
  src.buffer = sound.buf; src.playbackRate.value = rate; g.gain.value = gain;
  src.connect(g).connect(sound.ctx.destination); src.start();
}
for (const b of $$(".sound")) b.addEventListener("click", async () => {
  sound.on = !sound.on;
  for (const x of $$(".sound")) x.setAttribute("aria-pressed", String(sound.on));
  if (sound.on) { await soundOn(); snap(1.1, 0.6); }
});

export function agent(fig, colour, { act = "Idle", cls = "", style = "", ask = "" } = {}) {
  return `<span class="x-fg ag ${cls}" data-fig="${fig}" data-c="${colour}" data-act="${act}"${ask ? ` data-ask="${ask}"` : ""} style="${style}"><span class="x-cv"><img src="/cast/v4/${fig}-${colour}.webp" alt="" draggable="false"><svg viewBox="0 0 100 100"></svg></span></span>`;
}
const LIGHT = new Set(["gold", "sky"]);

export function brick({ n, c = "blue", label = "", em = "", x, r, cls = "", lights = false, center = false, style = "" }) {
  const col = PALETTE[c] ? `var(--${c})` : c;
  const pos = x === undefined ? "" : `--x:${x};--r:${r};`;
  return `<div class="bk ${LIGHT.has(c) ? "on-light" : ""} ${cls}" style="--n:${n};--c:${col};${pos}${style}">${label || em ? `<span class="bk-l${center ? " c" : ""}">${em ? EM(em) : ""}${label ? `<span>${label}</span>` : ""}</span>` : ""}${lights ? `<span class="bk-lights"><i></i><i></i></span>` : ""}</div>`;
}
const GO = `<svg viewBox="0 0 24 24"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>`;
const PTR = `<svg viewBox="0 0 24 24"><path d="M5 3l14 8-6.2 1.6L10 19z" fill="#171716" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

const BUILDS = {
  lerhave: {
    wide: { cols: 25, rows: 5, idea: { x: 1, n: 23 },
      rowsOf: [
        [{ x: 2, n: 5, c: "blue", label: "Mail", em: "mail" }, { x: 7, n: 5, c: "green", label: "Regnskab", em: "bank" }, { x: 12, n: 5, c: "sky", label: "Hjemmeside", em: "globe" }, { x: 17, n: 5, c: "brown", label: "Brand", em: "star" }],
        [{ x: 5, n: 5, c: "red", label: "Kunder", em: "members" }, { x: 10, n: 5, c: "purple", label: "Marked", em: "chart" }, { x: 15, n: 5, c: "orange", label: "Produkt", em: "box" }],
        [{ x: 8, n: 9, c: "gold", label: "Lerhave", center: true }],
        [{ x: 10, n: 5, c: "green", label: "Live", em: "spark", center: true }],
      ],
      agents: [{ fig: "heart", c: "pink", x: 2.6, r: 2, act: "Working" }, { fig: "bolt", c: "purple", x: 20.3, r: 2 }, { fig: "cloud", c: "sky", x: 5.6, r: 3 }, { fig: "puzzle", c: "green", x: 18.1, r: 3, act: "Working" },
        { fig: "moon", c: "blue", x: 8.4, r: 4 }, { fig: "star", c: "orange", x: 15.4, r: 4 }, { fig: "crown", c: "gold", x: 11.6, r: 5, big: true }] },
    narrow: { cols: 13, rows: 5, idea: { x: 0, n: 13 },
      rowsOf: [
        [{ x: 0.5, n: 4, c: "blue", label: "Mail", em: "mail" }, { x: 4.5, n: 4, c: "green", label: "Penge", em: "bank" }, { x: 8.5, n: 4, c: "sky", label: "Web", em: "globe" }],
        [{ x: 2.5, n: 4, c: "red", label: "Kunder" }, { x: 6.5, n: 4, c: "orange", label: "Produkt" }],
        [{ x: 4, n: 5, c: "gold", label: "Lerhave", center: true }],
        [{ x: 5, n: 3, c: "green", label: "Live", center: true }],
      ],
      agents: [{ fig: "heart", c: "pink", x: 0.7, r: 2, act: "Working" }, { fig: "bolt", c: "purple", x: 11, r: 2 }, { fig: "cloud", c: "sky", x: 2.7, r: 3 }, { fig: "puzzle", c: "green", x: 9.2, r: 3, act: "Working" }, { fig: "crown", c: "gold", x: 5.6, r: 5, big: true }] },
  },
};

const IDEAS = ["En webshop med keramik", "En café med takeaway", "Et malerfirma i Aarhus", "En app til hundeluftere", "Et marketingbureau"];

function buildMarkup(spec, { idea = true, placeholder = "Hvad er din idé?" } = {}) {
  const bricks = [];
  if (idea) bricks.push(`<form class="idea drop" style="--x:${spec.idea.x}" action="${APP}" data-i="0">${brick({ n: spec.idea.n, c: "#1f1e1c", cls: "bk--ink" }).replace("</div>", `<label class="bk-l"><span class="sr">Din idé</span><input class="idea-in" name="idea" autocomplete="off" placeholder="${placeholder}"></label><button class="idea-go" aria-label="Start din virksomhed">${GO}</button></div>`)}</form>`);
  spec.rowsOf.forEach((row, ri) => row.forEach((b) => bricks.push(brick({ ...b, r: ri + 1, cls: "drop" }))));
  const ags = [];
  for (const a of spec.agents) ags.push(agent(a.fig, a.c, { act: a.act || "Idle", cls: `drop${a.big ? " big" : ""}`, style: `--x:${a.x};--r:${a.r}` }));
  return `<div class="build" style="--cols:${spec.cols};--rows:${spec.rows}">${bricks.join("")}${ags.join("")}</div>`;
}

const clips = [];
function clip(root, render, play) {
  const c = { root, timers: [], playing: false };
  c.at = (t, fn) => { if (quiet) fn(); else c.timers.push(setTimeout(fn, t * 1000)); };
  c.reset = () => { c.timers.forEach(clearTimeout); c.timers = []; c.playing = false; runFigures(root, false); render(root); mountFigures(root); };
  c.start = () => { if (c.playing) return; c.playing = true; runFigures(root, true); play(c.at, root, c); };
  c.reset();
  clips.push(c);
  return c;
}
const seen = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const c = clips.find((x) => x.root === e.target);
    if (!c) continue;
    if (e.intersectionRatio >= 0.3 || (e.isIntersecting && e.boundingClientRect.top < innerHeight * 0.5)) c.start();
    else if (!e.isIntersecting && c.playing && !c.keep) c.reset();
  }
}, { threshold: [0, 0.3] });
const watch = (c) => seen.observe(c.root);

function type(at, el, text, t0, { step = S16, keep = false } = {}) {
  el.textContent = "";
  const span = document.createElement("span"), caret = document.createElement("span");
  caret.className = "caret is-typing";
  el.append(span, caret);
  let t = t0;
  [...text].forEach((_, i) => { t = t0 + i * step + (i % 2 ? SWING : 0); at(t, () => { span.textContent = text.slice(0, i + 1); }); });
  at(t + 0.05, () => { caret.classList.remove("is-typing"); if (!keep) at(1.2, () => caret.remove()); });
  return t + 0.05;
}

function dropBuild(at, root, t0, { gap = S16 * 2, rowGap = S16 * 2 } = {}) {
  const build = $(".build", root);
  let t = t0;
  const land = (el, pitch) => at(t, () => { el.classList.add("in"); at(0.26, () => snap(pitch, 0.42)); });
  const bricks = $$(".bk.drop", build), ags = $$(".ag.drop", build);
  const rowOf = (el) => Number(getComputedStyle(el).getPropertyValue("--r"));
  const rows = [...new Set(bricks.map(rowOf))].sort((a, b) => a - b);
  for (const r of rows) {
    for (const el of bricks.filter((b) => rowOf(b) === r)) { land(el, 0.92 + r * 0.05); t += gap; }
    t += rowGap;
    for (const el of ags.filter((a) => rowOf(a) === r + 1)) { land(el, 1.15 + r * 0.06); t += gap; }
  }
  const crown = ags.filter((a) => rowOf(a) > rows.length);
  for (const el of crown) { land(el, 1.3); t += gap; at(t + 0.5, () => figureOf(el)?.play("hooray")); }
  return t;
}

function ideaBrick(at, root, t0) {
  const form = $(".idea", root);
  if (!form) return t0;
  const input = $("input", form);
  let touched = false, i = 0, timer = 0;
  const stop = () => { touched = true; clearTimeout(timer); input.placeholder = "Hvad er din idé?"; };
  input.addEventListener("focus", stop, { once: true });
  form.addEventListener("submit", (e) => { e.preventDefault(); location.href = APP; });
  at(t0, () => form.classList.add("in"));
  const cycle = () => {
    if (touched || quiet) { if (quiet) input.placeholder = IDEAS[0]; return; }
    const text = IDEAS[i % IDEAS.length];
    let k = 0;
    const tick = () => {
      if (touched) return;
      if (k <= text.length) { input.placeholder = text.slice(0, k++); timer = setTimeout(tick, (S16 + (k % 2 ? SWING : 0)) * 1000); }
      else if (i < IDEAS.length * 2 - 1) { timer = setTimeout(() => { i++; erase(text.length); }, 2400); }
    };
    const erase = (n) => { if (touched) return; if (n > 0) { input.placeholder = text.slice(0, n - 2 > 0 ? n - 2 : 0); timer = setTimeout(() => erase(n - 2), 28); } else cycle(); };
    tick();
  };
  at(t0 + 0.5, cycle);
  return t0 + 0.5 + IDEAS[0].length * S16;
}

function heroes() {
  for (const root of $$("[data-build]")) {
    const stage = root;
    const which = () => (stage.clientWidth < 640 ? "narrow" : "wide");
    let layout = which();
    const c = clip(stage, (r) => { r.classList.toggle("is-narrow", layout === "narrow"); r.querySelector(".build-slot").innerHTML = buildMarkup(BUILDS[r.dataset.build][layout]); }, (at, r) => {
      const t = ideaBrick(at, r, 0.15);
      dropBuild(at, r, Math.min(t, 1.1) + 0.2);
    });
    c.keep = true;
    watch(c);
    let wait = 0;
    new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(() => { const next = which(); if (next !== layout) { layout = next; const was = c.playing; c.reset(); if (was) c.start(); } }, 150); }).observe(stage);
  }
}

function steps() {
  for (const root of $$("[data-steps]")) {
    const c = clip(root, () => {
      for (const s of $$(".step", root)) s.classList.remove("in");
      for (const el of $$(".drop", root)) el.classList.remove("in");
      for (const el of $$("[data-type]", root)) el.textContent = "";
    }, (at) => {
      let t = 0.1;
      for (const s of $$(".step", root)) {
        at(t, () => s.classList.add("in"));
        const ty = $("[data-type]", s);
        if (ty) t = type(at, ty, ty.dataset.type, t + 0.2, { keep: true }) + 0.2;
        for (const el of $$(".drop", s)) { const tt = t; at(tt, () => { el.classList.add("in"); at(0.26, () => snap(1, 0.35)); }); t += S16 * 2; }
        t += 0.5;
      }
    });
    watch(c);
  }
}

const PARTS = {
  mail(at, root) {
    const t1 = type(at, $(".addr span", root), "kunde@lerhave.dk", 0.3);
    const rows = $$(".row", root);
    let t = t1 + 0.2;
    rows.forEach((row, i) => {
      at(t, () => { row.classList.add("in"); snap(1.2, 0.25); });
      const chip = $(".chip", row);
      if (i < rows.length - 1) at(t + 0.9, () => { chip.className = "chip ok"; chip.textContent = "Besvaret"; snap(1.4, 0.3); });
      else at(t + 0.7, () => { chip.className = "chip wait"; chip.textContent = "Venter på dig"; });
      t += 0.55;
    });
    const ask = $(".ask", root), yes = $(".pick", ask), f = figureOf($(".part-who .ag", root));
    at(t + 0.6, () => { ask.classList.add("in"); f?.set("Waiting", "question"); });
    tapAt(at, root, yes, t + 1.6, () => {
      yes.classList.add("is-on"); snap(1, 0.6);
      const chip = $(".chip", rows.at(-1)); chip.className = "chip ok"; chip.textContent = "Besvaret";
      f?.set("Working"); at(0.8, () => f?.play("hooray"));
    });
    for (const b of $$(".pick", ask)) b.addEventListener("click", () => { for (const x of $$(".pick", ask)) x.classList.toggle("is-on", x === b); snap(1, 0.6); });
  },
  books(at, root) {
    const txs = $$(".tx", root);
    const f = figureOf($(".part-who .ag", root));
    let sales = 0, costs = 0, t = 0.4;
    at(0.2, () => f?.set("Working"));
    txs.forEach((tx) => {
      const v = Number(tx.dataset.v);
      at(t, () => {
        tx.classList.add("in"); snap(1.25, 0.25);
        if (v > 0) sales += v; else costs -= v;
        $("[data-sales]", root).textContent = kr(SALES0 + sales);
        $("[data-costs]", root).textContent = kr(COSTS0 + costs);
        $("[data-result]", root).textContent = kr(SALES0 + sales - COSTS0 - costs);
      });
      t += S16 * 4;
    });
    const bars = $$(".bars i", root);
    bars.forEach((b, i) => at(t + 0.2 + i * S16 * 2, () => { b.style.height = `${b.dataset.h}%`; }));
    at(t + 0.4 + bars.length * S16 * 2, () => { snap(1, 0.6); f?.set("Idle"); f?.play("hooray"); });
  },
  site(at, root) {
    const f = figureOf($(".part-who .ag", root));
    at(0.2, () => f?.set("Working"));
    const ph = $$(".ph", root);
    let t = 0.4;
    for (const p of ph) {
      if (p.dataset.type) { at(t, () => p.classList.add("in")); t = type(at, p, p.dataset.type, t, { keep: false }) + 0.2; }
      else { at(t, () => { p.classList.add("in"); snap(1.2, 0.25); }); t += S16 * 3; }
    }
    $$(".sw i", root).forEach((s, i) => at(t + i * S16 * 2, () => { s.classList.add("in"); snap(1.3 + i * 0.06, 0.28); }));
    t += 1.0;
    const btn = $(".go-live", root), v = $(".live-row .v", root);
    at(t, () => f?.set("Idle"));
    tapAt(at, root, btn, t + 0.6, () => { btn.classList.add("is-done"); btn.textContent = "Live"; v.innerHTML = "<b>Version 3 er live.</b>"; snap(1, 0.65); f?.play("hooray"); });
  },
  rules(at, root) {
    const seg = $$(".seg", root)[0];
    const btn = seg && $$("button", seg)[1];
    const wait = $("[data-wait]", root);
    if (btn) tapAt(at, root, btn, 1.4, () => { pressSeg(btn); snap(1, 0.6); });
    at(2.6, () => { if (wait) wait.textContent = "0"; figureOf($(".part-who .ag", root))?.play("hooray"); });
  },
};
const SALES0 = 21_960, COSTS0 = 14_820;
function pressSeg(b) { for (const x of $$("button", b.parentElement)) x.setAttribute("aria-pressed", String(x === b)); }

function tapAt(at, root, target, t, done) {
  let ptr = $(".ptr", root);
  if (!ptr) { ptr = document.createElement("span"); ptr.className = "ptr"; ptr.innerHTML = PTR; root.append(ptr); }
  const where = () => { const a = root.getBoundingClientRect(), b = target.getBoundingClientRect(); return [b.left - a.left + b.width * 0.55, b.top - a.top + b.height * 0.6]; };
  at(t - 1.0, () => { const [x, y] = where(); ptr.style.transition = "none"; ptr.style.transform = `translate(${x + 90}px, ${y + 70}px)`; ptr.classList.add("in"); });
  at(t - 0.9, () => { const [x, y] = where(); ptr.style.transition = "opacity .2s, transform .8s cubic-bezier(.2,.7,.2,1)"; ptr.style.transform = `translate(${x}px, ${y}px)`; });
  at(t, () => { ptr.classList.add("tap"); done(); });
  at(t + 0.9, () => { ptr.classList.remove("in", "tap"); });
}

function parts() {
  for (const root of $$("[data-part]")) {
    const tpl = root.innerHTML;
    const c = clip(root, (r) => { r.innerHTML = tpl; wire(r); }, (at, r) => PARTS[r.dataset.part](at, r));
    watch(c);
  }
}

function wire(r) {
  for (const t of $$(".tog", r)) t.addEventListener("click", () => { t.setAttribute("aria-checked", String(t.getAttribute("aria-checked") !== "true")); snap(1.2, 0.5); });
  for (const b of $$(".seg button", r)) b.addEventListener("click", () => { pressSeg(b); snap(1, 0.5); });
  for (const b of $$(".go-live", r)) b.addEventListener("click", () => { b.classList.add("is-done"); b.textContent = "Live"; const v = $(".live-row .v", r); if (v) v.innerHTML = "<b>Version 3 er live.</b>"; snap(1, 0.6); });
}

const TOGETHER = {
  wide: { cols: 18, rows: 3, idea: { x: 1, n: 16 },
    rowsOf: [[{ x: 2, n: 4, c: "orange", label: "Menu", em: "book" }, { x: 6, n: 5, c: "blue", label: "Bestilling", em: "cart" }, { x: 11, n: 5, c: "pink", label: "Instagram", em: "chat" }], [{ x: 5, n: 8, c: "purple", label: "Café Ler", center: true }]],
    agents: [{ fig: "acorn", c: "gold", x: 2.4, r: 2 }, { fig: "mushroom", c: "sky", x: 14.4, r: 2 }, { fig: "crown", c: "gold", x: 8.1, r: 3, big: true }] },
  narrow: { cols: 12, rows: 3, idea: { x: 0, n: 12 },
    rowsOf: [[{ x: 0.5, n: 4, c: "orange", label: "Menu" }, { x: 4.5, n: 4, c: "blue", label: "Bestil" }, { x: 8.5, n: 3, c: "pink" }], [{ x: 3, n: 6, c: "purple", label: "Café Ler", center: true }]],
    agents: [{ fig: "acorn", c: "gold", x: 0.7, r: 2 }, { fig: "crown", c: "gold", x: 5.2, r: 3, big: true }] },
};
function together() {
  for (const root of $$("[data-together]")) {
    const layout = () => (root.clientWidth < 640 ? "narrow" : "wide");
    const c = clip(root, (r) => {
      const spec = TOGETHER[layout()];
      r.classList.toggle("is-narrow", layout() === "narrow");
      $(".build-slot", r).innerHTML = buildMarkup(spec, { placeholder: "" }).replace('class="idea drop"', 'class="idea drop in"');
      const input = $(".idea-in", r); input.value = "En café med takeaway"; input.readOnly = true; input.tabIndex = -1;
      $(".idea-go", r)?.remove();
      for (const p of $$(".who-ptr", r)) p.style.transform = `translate(${p.dataset.home})`;
    }, (at, r) => {
      const ptrs = $$(".who-ptr", r), bricks = $$(".bk.drop", r), ags = $$(".ag.drop", r);
      let t = 0.3;
      const order = [...bricks.map((el) => ({ el, kind: "b" })), ...ags.map((el) => ({ el, kind: "a" }))];
      order.forEach(({ el, kind }, i) => {
        const p = ptrs[i % ptrs.length];
        at(t, () => { const a = r.getBoundingClientRect(), b = el.getBoundingClientRect(); p.style.transform = `translate(${b.left - a.left + b.width / 2}px, ${b.top - a.top - 8}px)`; });
        at(t + 0.75, () => { el.classList.add("in"); at(0.26, () => snap(kind === "b" ? 0.95 : 1.2, 0.4)); if (kind === "a" && el.classList.contains("big")) at(0.6, () => figureOf(el)?.play("hooray")); });
        t += 0.62;
      });
      at(t + 0.9, () => { for (const p of ptrs) p.style.transform = `translate(${p.dataset.home})`; });
    });
    watch(c);
  }
}

const STEPS = [[100_000, 0.10], [250_000, 0.05], [500_000, 0.02], [1_000_000, 0.01], [Infinity, 0.002]];
const MARKS = [0, 50_000, 150_000, 500_000, 2_000_000];
const fee = (sales) => { let left = sales, low = 0, sum = 0; for (const [high, rate] of STEPS) { const part = Math.max(0, Math.min(left, high - low)); sum += part * rate; left -= part; low = high; if (left <= 0) break; } return sum; };
const fromSlider = (v) => { const seg = Math.min(3, Math.floor(v / 250)), f = (v - seg * 250) / 250; return Math.round((MARKS[seg] + f * (MARKS[seg + 1] - MARKS[seg])) / 1000) * 1000; };
const toSlider = (s) => { for (let i = 0; i < 4; i++) if (s <= MARKS[i + 1]) return i * 250 + ((s - MARKS[i]) / (MARKS[i + 1] - MARKS[i])) * 250; return 1000; };
const pct = (n) => `${(Math.round(n * 1000) / 10).toLocaleString("da-DK")} %`;
const nbkr = (n) => kr(n).replace(" kr.", " kr.");
const dots = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
function countUp(el, from, to, ms, fmt) {
  if (quiet) { el.textContent = fmt(to); return; }
  const t0 = performance.now();
  const step = (now) => { const k = Math.min(1, (now - t0) / ms); el.textContent = fmt(from + (to - from) * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const TOTALS = [[1, 4, 90], [1, 5, 250], [2, 7, 510], [2, 7, 820]];
function deal() {
  for (const root of $$("[data-invest]")) {
    const n = $$(".iv-mh", root).length, band = $(".iv-band", root), steps = $$(".iv-step i", root);
    const tot = Object.fromEntries($$("[data-tot]", root).map((el) => [el.dataset.tot, el]));
    const fillSteps = (sales) => { let low = 0; STEPS.forEach(([high], i) => { const top = Math.min(high, 2_000_000); steps[i].style.setProperty("--f", Math.max(0, Math.min(1, (sales - low) / (top - low))).toFixed(3)); low = high; }); };
    const own = (m) => {
      if (!m) { band.style.clipPath = "inset(0 100% 0 0 round 10px)"; return; }
      const b = band.getBoundingClientRect(), right = m === n ? b.right : $(`.iv-mh[data-m="${m}"]`, root).getBoundingClientRect().right - 16;
      band.style.clipPath = `inset(0 ${Math.max(0, b.right - right)}px 0 0 round 10px)`;
    };
    let shown = 0;
    const showMonth = (m) => {
      shown = m;
      for (const el of $$(`[data-m="${m}"]`, root)) el.classList.add("on");
      $$(`.iv-put[data-m="${m}"] .x-fg`, root).forEach((f) => f.style.setProperty("--k", String(f.classList.contains("is-new") ? 1 + [...f.parentElement.querySelectorAll(".is-new")].indexOf(f) : 0)));
      const hrs = $(`.iv-put[data-m="${m}"] .iv-hrs`, root);
      countUp(hrs, 0, Number(hrs.dataset.h), 800, (v) => `${Math.round(v)} timer`);
      const [tm, tc, th] = TOTALS[m - 1];
      tot.m.textContent = `${tm} ${tm === 1 ? "maskine" : "maskiner"}`; tot.c.textContent = `${tc} computere`;
      countUp(tot.h, m > 1 ? TOTALS[m - 2][2] : 0, th, 800, dots);
      own(m);
      snap(1 + m * 0.06, 0.3);
    };
    const sheet = $("[data-calc]", root), open = $("[data-calc-open]", root), input = $("input", sheet);
    const c = clip(root, () => {
      root.classList.add("is-armed");
      for (const el of $$(".on", root)) el.classList.remove("on");
      tot.m.textContent = "0 maskiner"; tot.c.textContent = "0 computere"; tot.h.textContent = "0";
      shown = 0;
      band.style.transition = "none"; own(0); void band.offsetWidth; band.style.transition = "";
      if (sheet.hidden) fillSteps(0);
    }, (at) => {
      for (let m = 1; m <= n; m++) at(0.35 + (m - 1) * 1.05, () => showMonth(m));
      const ts = 0.35 + n * 1.05 + 0.15;
      at(ts, () => { $("[data-sale]", root).classList.add("on"); countUp($("[data-keep]", root), 0, 11_160, 1100, nbkr); snap(1.25, 0.45); });
      at(ts + 1.1, () => { if (sheet.hidden) fillSteps(12_400); });
    });
    watch(c);
    addEventListener("resize", () => own(shown));

    const show = (sales) => {
      const pay = fee(sales), bar = $(".iv-sbar", sheet);
      $("[data-sales]", sheet).textContent = nbkr(sales);
      $("[data-keep-c]", sheet).textContent = nbkr(sales - pay);
      $("[data-us]", sheet).textContent = nbkr(pay);
      $("[data-pct]", sheet).textContent = `${(sales ? pct(pay / sales) : "0 %").replace(" ", " ")} af dit salg`;
      bar.style.setProperty("--you", String(Math.max(0.0001, sales - pay)));
      bar.style.setProperty("--us", String(Math.max(0.0001, pay)));
      fillSteps(sales);
      input.style.setProperty("--p", `${input.value / 10}%`);
      input.setAttribute("aria-valuetext", `${kr(sales)} om måneden`);
    };
    input.addEventListener("input", () => show(fromSlider(Number(input.value))));
    const toggle = (on) => {
      sheet.hidden = !on; open.setAttribute("aria-expanded", String(on));
      if (on) { input.value = String(toSlider(150_000)); show(150_000); input.focus({ preventScroll: true }); }
      else { fillSteps(c.playing ? 12_400 : 0); open.focus({ preventScroll: true }); }
    };
    open.addEventListener("click", () => toggle(sheet.hidden));
    $("[data-calc-close]", sheet).addEventListener("click", () => toggle(false));
    sheet.addEventListener("keydown", (e) => { if (e.key === "Escape") toggle(false); });
  }
}

function stacks() {
  for (const root of $$("[data-stack]")) {
    const c = clip(root, () => { for (const el of $$(".drop", root)) el.classList.remove("in"); for (const l of $$(".bk-lights", root)) l.classList.remove("is-on"); }, (at) => {
      let t = 0.2;
      for (const el of $$(".drop", root)) {
        at(t, () => { el.classList.add("in"); at(0.26, () => snap(0.9, 0.4)); });
        const l = $(".bk-lights", el);
        if (l) { at(t + 0.6, () => l.classList.add("is-on")); }
        t += 0.42;
      }
      blink(at, root, t + 0.8);
    });
    watch(c);
  }
}

function blink(at, root, t) {
  const lights = $$(".bk-lights", root);
  if (!lights.length || quiet) return;
  const go = () => { const l = lights[Math.floor(Math.random() * lights.length)]; l.classList.remove("is-on"); setTimeout(() => l.classList.add("is-on"), 140); };
  for (let i = 0; i < 12; i++) at(t + i * 2.2 + Math.random(), go);
}
function plate() {
  for (const root of $$("[data-plate]")) {
    const c = clip(root, () => { for (const el of $$(".drop", root)) el.classList.remove("in"); $(".plate", root)?.classList.remove("is-glow"); const w = $(".wobble", root); if (w) w.style.transform = ""; }, (at) => {
      let t = 0.2;
      for (const el of $$(".drop", root)) { at(t, () => { el.classList.add("in"); at(0.26, () => snap(1, 0.35)); }); t += S16 * 2; }
      const w = $(".wobble", root), p = $(".plate", root);
      if (!w) return;
      at(t + 0.8, () => { w.style.transition = "transform .5s cubic-bezier(.5,0,.75,0)"; w.style.transform = "translate(60%, 0) rotate(24deg)"; });
      at(t + 1.3, () => { p.classList.add("is-glow"); snap(0.85, 0.5); w.style.transition = "transform .7s cubic-bezier(.34,1.56,.64,1)"; w.style.transform = ""; });
      at(t + 2.4, () => { figureOf($(".ag", root))?.play("hooray"); });
    });
    watch(c);
  }
}

function header() {
  const top = $(".top");
  if (!top) return;
  const on = () => top.classList.toggle("is-scrolled", scrollY > 8);
  addEventListener("scroll", on, { passive: true }); on();
}
function headlines() {
  for (const h of $$("[data-type-h]")) {
    const text = h.textContent;
    h.setAttribute("aria-label", text);
    const c = clip(h, () => { h.innerHTML = `<span aria-hidden="true">${text}</span>`; }, (at) => {
      const span = h.firstElementChild; span.style.visibility = "hidden";
      const live = document.createElement("span"); live.setAttribute("aria-hidden", "true"); h.prepend(live);
      at(0, () => { span.style.position = "absolute"; });
      type(at, live, text, 0.05, { step: 0.06 });
      at(0.06 * text.length + 0.3, () => { live.remove(); span.style.position = ""; span.style.visibility = ""; });
    });
    c.keep = true;
    watch(c);
  }
}

function loose() {
  for (const root of $$("[data-figs]")) { mountFigures(root); new IntersectionObserver(([e]) => runFigures(root, e.isIntersecting)).observe(root); }
}

function cast() {
  for (const root of $$("[data-cast]")) {
    const home = () => { for (const p of $$(".who-ptr", root)) p.style.transform = `translate(${p.dataset.home})`; };
    const c = clip(root, () => { for (const el of $$(".float", root)) el.classList.remove("in"); home(); }, (at) => {
      const ptrs = $$(".who-ptr", root);
      let t = 0.25;
      $$(".float", root).forEach((el, i) => {
        const p = ptrs.length ? ptrs[i % ptrs.length] : null;
        if (p) {
          at(t, () => { const a = root.getBoundingClientRect(), b = el.getBoundingClientRect(); p.style.transform = `translate(${b.left - a.left + b.width / 2}px, ${b.top - a.top + b.height / 2}px)`; });
          t += 0.8;
        }
        at(t, () => { el.classList.add("in"); at(0.32, () => snap(0.95 + (i % 4) * 0.08, 0.4)); });
        t += p ? 0.1 : 0;
      });
      if (ptrs.length) at(t + 0.6, home);
      const lead = $(".float.lead-fig .x-fg", root);
      if (lead) at(t + 0.45, () => figureOf(lead)?.play("hooray"));
    });
    c.keep = root.hasAttribute("data-keep");
    watch(c);
  }
}

const FEAT_SECONDS = { mail: 9.5, books: 7.5, site: 9.5, rules: 5 };
function features() {
  for (const root of $$("[data-features]")) {
    const panels = $$(".fpanel", root), tabs = $$(".ftab", root), tpls = panels.map((p) => p.innerHTML);
    const show = (i) => {
      root.style.setProperty("--fc", panels[i].dataset.c);
      root.style.setProperty("--fon", panels[i].dataset.on);
      panels.forEach((p, k) => p.classList.toggle("is-on", k === i));
      tabs.forEach((t, k) => { t.classList.toggle("is-on", k === i); t.setAttribute("aria-selected", String(k === i)); t.classList.remove("is-run"); });
    };
    const fresh = (i) => { const p = panels[i]; p.innerHTML = tpls[i]; wire(p); mountFigures(p); };
    let c;
    const start = (i, auto) => {
      show(i); fresh(i);
      const key = panels[i].dataset.part;
      if (auto && !quiet) { tabs[i].style.setProperty("--d", `${FEAT_SECONDS[key]}s`); void tabs[i].offsetWidth; tabs[i].classList.add("is-run"); }
      PARTS[key](c.at, panels[i]);
    };
    c = clip(root, () => { panels.forEach((_, i) => fresh(i)); show(0); }, (at) => {
      let t = 0;
      panels.forEach((p, i) => { at(t, () => start(i, i < panels.length - 1)); t += FEAT_SECONDS[p.dataset.part]; });
    });
    tabs.forEach((tab, i) => tab.addEventListener("click", () => {
      c.timers.forEach(clearTimeout); c.timers = []; c.playing = true; runFigures(root, true);
      start(i, false);
    }));
    watch(c);
  }
}

header();
headlines();
cast();
features();
deal();
stacks();
plate();
loose();
