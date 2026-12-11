const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

for (const img of $$("img[data-src]")) img.src = `./${img.dataset.src}`;

const NAME = "Lerhave";
const IDEA = "Kopper og skåle i stentøj, drejet i hånden på Nørrebro og solgt på nettet.";

const app = $("#app");
const scenes = { start: $('[data-hx-scene="start"]'), starting: $('[data-hx-scene="starting"]'), company: $('[data-hx-scene="company"]') };
const crown = $(".hx-crown");
const cursor = $(".hx-cursor");
const pages = { identity: $('[data-hx-page="identity"]'), website: $('[data-hx-page="website"]') };
const rows = Object.fromEntries($$("[data-hx-row]").map((el) => [el.dataset.hxRow, el]));
const link = (slug) => $(".rail-surface", rows[slug]);
const cofounderFig = $(".hx-cofounder-figure");
const count = $("[data-hx-count]");
const site = $(".hx-site");

let run = 0;
let timers = [];
const at = (t, fn) => {
  const id = run;
  timers.push(setTimeout(() => id === run && fn(), t * 1000));
};
const stop = () => {
  run++;
  for (const t of timers) clearTimeout(t);
  timers = [];
};

function show(name) {
  for (const [k, el] of Object.entries(scenes)) el.hidden = k !== name;
}

function page(name) {
  for (const [k, el] of Object.entries(pages)) el.hidden = k !== name;
  for (const [k, el] of Object.entries(rows)) $(".rail-surface", el).classList.toggle("active", k === name);
  $(".cofounder-home").classList.toggle("active", !name);
}

function type(el, text, t0, dur) {
  const step = dur / text.length;
  for (let i = 1; i <= text.length; i++) at(t0 + i * step, () => { el.value = text.slice(0, i); });
}

function rectIn(el) {
  const a = app.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  return { x: r.left - a.left, y: r.top - a.top, w: r.width, h: r.height };
}

function pointAt(el, t, press) {
  at(t, () => {
    const r = rectIn(el);
    cursor.classList.add("is-on");
    cursor.style.transform = `translate(${r.x + r.w * 0.55}px, ${r.y + r.h * 0.55}px)`;
  });
  if (press) {
    at(t + 0.75, () => { cursor.classList.add("is-press"); el.classList.add("hx-press"); });
    at(t + 0.9, () => { cursor.classList.remove("is-press"); el.classList.remove("hx-press"); press(); });
  }
}

function placeCrown() {
  const size = Math.min(630, innerHeight * 0.72, innerWidth * 0.5);
  crown.style.width = crown.style.height = `${size}px`;
  crown.style.left = `${size * -0.31}px`;
  crown.style.top = `${innerHeight - size + size * 0.215}px`;
  $(".figure", crown).style.width = $(".figure", crown).style.height = `${size}px`;
  return size;
}

function landCrown() {
  const size = placeCrown();
  const from = { x: size * -0.31, y: innerHeight - size + size * 0.215 };
  const to = rectIn(cofounderFig);
  const k = to.w / size;
  crown.style.transform = `translate(${to.x - from.x}px, ${to.y - from.y}px) scale(${k})`;
}

function reset() {
  show("start");
  app.classList.remove("start-arriving");
  $(".hero", scenes.start).classList.remove("is-leaving");
  $(".hero-name", scenes.start).value = "";
  $(".hero-idea", scenes.start).value = "";
  for (const p of $$("[data-hx-pill]")) { p.classList.remove("is-selected"); p.setAttribute("aria-pressed", "false"); }
  crown.className = "start-crown hx-crown";
  crown.style.transform = "";
  placeCrown();
  cofounderFig.classList.add("is-awaited");
  cursor.className = "hx-cursor";
  for (const slug of ["identity", "website", "product"]) { rows[slug].classList.add("hx-unborn"); link(slug).classList.remove("hx-busy"); }
  page("identity");
  for (const g of $$(".studio-mark-grounds")) g.classList.add("is-empty");
  for (const s of $$(".studio-mark")) s.classList.remove("is-changed");
  $("[data-hx-name]").textContent = "Identitet";
  $("[data-hx-name]").classList.remove("is-changed");
  for (const c of $$("[data-hx-card]")) c.classList.add("is-empty");
  for (const el of $$(".hx-in")) el.classList.remove("hx-on");
  agents("working", innerWidth < 700);
  $("[data-hx-excerpt]").textContent = "Jeg tegner logo og ordmærke og vælger farver ud fra glasurerne.";
  pickOption(1);
  $("[data-hx-explore]").classList.remove("hx-gone");
  $("[data-hx-done]").classList.add("hx-unborn");
  $("[data-hx-loading]").hidden = true;
  count.textContent = "1";
  nav(false);
  panel(true);
  scrollStudio(null);
}

function agents(state, small) {
  const win = $("[data-hx-agents]");
  const card = $("[data-hx-agent]");
  card.className = `surface-agent-card is-${state}`;
  $(".surface-agents-dot", card).className = `surface-agents-dot is-${state}`;
  $("[data-hx-badge]").textContent = state === "working" ? "Arbejder" : "Svarede";
  win.classList.toggle("is-expanded", !small);
  $(".surface-agents-card", win).hidden = small;
  const pill = $(".surface-agents-pill", win);
  pill.hidden = !small;
  pill.className = `surface-agents-pill is-${state}`;
  $(".surface-agents-dot", pill).className = `surface-agents-dot is-${state}`;
  $(".surface-agents-pill-label", pill).textContent = state === "working" ? "1 agent arbejder" : "1 agentsvar";
}

function scrollStudio(to) {
  const box = $(".surface-mount", pages.identity);
  const target = to ? $(`[data-block-id="${to}"]`, box) : null;
  const top = target ? target.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - 24 : 0;
  box.scrollTo({ top, behavior: to ? "smooth" : "instant" });
}

function nav(open) {
  scenes.company.classList.toggle("navigation-open", open);
}

function panel(open) {
  pages.website.classList.toggle("has-drawer", open);
  $(".surface-drawer", pages.website).hidden = !open;
}

function pickOption(n) {
  for (const o of $$("[data-hx-option]")) {
    const on = Number(o.dataset.hxOption) === n;
    o.classList.toggle("is-picked", on);
    o.setAttribute("aria-checked", String(on));
  }
  site.dataset.hxVariant = String(n);
}

function bump(n) {
  count.textContent = String(n);
  count.classList.add("is-bump");
  setTimeout(() => count.classList.remove("is-bump"), 300);
}

function born(slug, busy = true) {
  rows[slug].classList.remove("hx-unborn");
  link(slug).classList.toggle("hx-busy", busy);
}

function play() {
  stop();
  reset();
  const name = $(".hero-name", scenes.start);
  const idea = $(".hero-idea", scenes.start);
  type(name, NAME, 0.5, 0.5);
  type(idea, IDEA, 1.2, 1.9);
  pointAt($('[data-hx-pill="website"]'), 3.0, () => {
    const p = $('[data-hx-pill="website"]');
    p.classList.add("is-selected"); p.setAttribute("aria-pressed", "true");
  });
  pointAt($('[data-hx-pill="product"]'), 4.0, () => {
    const p = $('[data-hx-pill="product"]');
    p.classList.add("is-selected"); p.setAttribute("aria-pressed", "true");
  });
  pointAt($(".hero-go"), 5.0, () => {
    cursor.classList.remove("is-on");
    crown.classList.add("is-cheering");
    $(".hero", scenes.start).classList.add("is-leaving");
  });
  at(6.5, () => { crown.classList.remove("is-cheering"); show("starting"); });

  const narrow = innerWidth < 700;
  const d = narrow ? 1.4 : 0;
  at(9.0, () => {
    show("company");
    app.classList.add("start-arriving");
    nav(narrow);
    born("identity");
    page("identity");
  });
  at(9.3, () => landCrown());
  at(10.2, () => { crown.classList.add("is-landed"); cofounderFig.classList.remove("is-awaited"); });
  if (narrow) pointAt(link("identity"), 10.5, () => { nav(false); cursor.classList.remove("is-on"); });

  const mark = (id) => {
    const s = $(`[data-block-id="${id}"]`);
    s.classList.add("is-changed");
    $(".studio-mark-grounds", s).classList.remove("is-empty");
  };
  at(10.8 + d, () => mark("logo"));
  at(11.3 + d, () => mark("wordmark"));
  at(11.8 + d, () => { const h = $("[data-hx-name]"); h.textContent = NAME; h.classList.add("is-changed"); });
  at(12.3 + d, () => $$("[data-hx-card]").forEach((c) => c.classList.remove("is-empty")));
  at(12.6 + d, () => scrollStudio("mission"));
  at(12.9 + d, () => $$(".studio-swatch.hx-in").forEach((el) => el.classList.add("hx-on")));
  at(13.5 + d, () => scrollStudio("palette"));
  at(13.8 + d, () => $$(".studio-type-row.hx-in").forEach((el) => el.classList.add("hx-on")));
  at(14.3 + d, () => {
    agents("replied", narrow);
    $("[data-hx-excerpt]").textContent = "Lerhaves logo, farver og skrift er klar. Hjemmeside og Produkt bygger videre på dem.";
    link("identity").classList.remove("hx-busy");
  });

  at(15.0 + d, () => { nav(narrow); born("website"); bump(2); });
  pointAt(link("website"), 15.6 + d, () => {
    nav(false);
    page("website");
    $("[data-hx-loading]").hidden = false;
  });
  at(16.9 + d, () => { $("[data-hx-loading]").hidden = true; });
  pointAt($('[data-hx-option="2"]'), 17.4 + d, () => pickOption(2));
  pointAt($('[data-hx-option="3"]'), 18.7 + d, () => pickOption(3));
  pointAt($('[data-hx-option="1"]'), 20.0 + d, () => pickOption(1));
  pointAt($("[data-hx-use]"), 21.2 + d, () => {
    $("[data-hx-explore]").classList.add("hx-gone");
    $("[data-hx-done]").classList.remove("hx-unborn");
    link("website").classList.remove("hx-busy");
  });
  if (narrow) at(22.4 + d, () => panel(false));
  at(22.6 + d * 2, () => { cursor.classList.remove("is-on"); nav(narrow); born("product"); bump(3); });
  at(27.5 + d * 2, () => play());
}

function still() {
  stop();
  reset();
  show("company");
  crown.classList.add("is-landed");
  cofounderFig.classList.remove("is-awaited");
  for (const slug of ["identity", "website", "product"]) born(slug, slug === "product");
  for (const g of $$(".studio-mark-grounds")) g.classList.remove("is-empty");
  $("[data-hx-name]").textContent = NAME;
  for (const c of $$("[data-hx-card]")) c.classList.remove("is-empty");
  for (const el of $$(".hx-in")) el.classList.add("hx-on");
  $("[data-hx-explore]").classList.add("hx-gone");
  $("[data-hx-done]").classList.remove("hx-unborn");
  count.textContent = "3";
  page("website");
}

const calm = matchMedia("(prefers-reduced-motion: reduce)");
let visible = false;
function decide() {
  if (calm.matches) return still();
  if (visible) play();
  else { stop(); reset(); }
}
calm.addEventListener("change", decide);
new IntersectionObserver((entries) => {
  const v = entries.some((e) => e.intersectionRatio >= 0.35);
  if (v !== visible) { visible = v; decide(); }
}, { threshold: [0, 0.35, 0.6] }).observe(document.body);
addEventListener("resize", () => { if (!scenes.start.hidden) placeCrown(); });
reset();
if (calm.matches) still();
