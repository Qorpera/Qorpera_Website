const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

for (const img of $$("img[data-src]")) img.src = `./${img.dataset.src}`;

const NAME = "Lerhave";

const app = $("#app");
const frame = $("[data-hx-frame]");
const cursor = $(".hx-cursor");
const pages = { cofounder: $('[data-hx-page="cofounder"]'), identity: $('[data-hx-page="identity"]'), website: $('[data-hx-page="website"]') };
const rows = Object.fromEntries($$("[data-hx-row]").map((el) => [el.dataset.hxRow, el]));
const link = (slug) => $(".rail-surface", rows[slug]);
const count = $("[data-hx-count]");
const site = $(".hx-site");
const msgs = $$("[data-hx-msg]");
const activity = $("[data-hx-activity]");
const messages = $("[data-hx-messages]");
const composer = $("[data-hx-composer]");
const send = $("[data-hx-send]");
const ASK = msgs[0].textContent;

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

function page(name) {
  for (const [k, el] of Object.entries(pages)) el.hidden = k !== name;
  for (const [k, el] of Object.entries(rows)) $(".rail-surface", el).classList.toggle("active", k === name);
  $(".cofounder-home").classList.toggle("active", name === "cofounder");
  frame.classList.toggle("has-thread", name === "cofounder");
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

function toEnd(smooth = true) {
  messages.scrollTo({ top: messages.scrollHeight, behavior: smooth ? "smooth" : "instant" });
}

function say(i) {
  msgs[i].hidden = false;
  msgs[i].classList.add("hx-arrive");
  toEnd();
}

function working(on) {
  activity.hidden = !on;
  $(".cofounder-home").classList.toggle("is-working", on);
  toEnd();
}

function reset() {
  cursor.className = "hx-cursor";
  for (const m of msgs) { m.hidden = true; m.classList.remove("hx-arrive"); }
  activity.hidden = true;
  composer.value = "";
  send.disabled = true;
  for (const slug of ["identity", "website", "product"]) { rows[slug].classList.add("hx-unborn"); link(slug).classList.remove("hx-busy"); }
  page("cofounder");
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
  setCount(0);
  nav(false);
  panel(true);
  scrollStudio(null);
  toEnd(false);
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
  frame.classList.toggle("navigation-open", open);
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

function setCount(n) {
  count.textContent = String(n);
  count.hidden = n === 0;
}

function bump(n) {
  setCount(n);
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
  const narrow = innerWidth < 700;
  const d = narrow ? 1.2 : 0;

  at(0.6, () => { send.disabled = false; });
  type(composer, ASK, 0.6, 2.4);
  pointAt(send, 2.6, () => {
    composer.value = "";
    send.disabled = true;
    cursor.classList.remove("is-on");
    say(0);
  });
  at(4.0, () => working(true));
  at(5.0, () => say(1));
  at(5.9, () => { born("identity"); bump(1); });
  at(7.2, () => say(2));
  at(8.1, () => { born("website"); bump(2); });
  at(9.3, () => say(3));
  at(10.2, () => { born("product"); bump(3); });
  at(11.3, () => { working(false); say(4); });

  if (narrow) at(12.4, () => nav(true));
  pointAt(link("identity"), 12.4 + d * 0.5, () => {
    nav(false);
    page("identity");
    cursor.classList.remove("is-on");
  });

  const T = 13.8 + d;
  const mark = (id) => {
    const s = $(`[data-block-id="${id}"]`);
    s.classList.add("is-changed");
    $(".studio-mark-grounds", s).classList.remove("is-empty");
  };
  at(T, () => mark("logo"));
  at(T + 0.5, () => mark("wordmark"));
  at(T + 1.0, () => { const h = $("[data-hx-name]"); h.textContent = NAME; h.classList.add("is-changed"); });
  at(T + 1.5, () => $$("[data-hx-card]").forEach((c) => c.classList.remove("is-empty")));
  at(T + 1.8, () => scrollStudio("mission"));
  at(T + 2.1, () => $$(".studio-swatch.hx-in").forEach((el) => el.classList.add("hx-on")));
  at(T + 2.7, () => scrollStudio("palette"));
  at(T + 3.0, () => $$(".studio-type-row.hx-in").forEach((el) => el.classList.add("hx-on")));
  at(T + 3.5, () => {
    agents("replied", narrow);
    $("[data-hx-excerpt]").textContent = "Lerhaves logo, farver og skrift er klar. Hjemmeside og Produkt bygger videre på dem.";
    link("identity").classList.remove("hx-busy");
  });

  const W = T + 4.5;
  if (narrow) at(W, () => nav(true));
  pointAt(link("website"), W + d * 0.5, () => {
    nav(false);
    page("website");
    $("[data-hx-loading]").hidden = false;
  });
  const S = W + d * 0.5 + 0.9;
  at(S + 1.3, () => { $("[data-hx-loading]").hidden = true; });
  pointAt($('[data-hx-option="2"]'), S + 1.6, () => pickOption(2));
  pointAt($('[data-hx-option="3"]'), S + 2.9, () => pickOption(3));
  pointAt($('[data-hx-option="1"]'), S + 4.2, () => pickOption(1));
  pointAt($("[data-hx-use]"), S + 5.4, () => {
    $("[data-hx-explore]").classList.add("hx-gone");
    $("[data-hx-done]").classList.remove("hx-unborn");
    link("website").classList.remove("hx-busy");
  });
  if (narrow) at(S + 6.8, () => panel(false));
  at(S + 7.0, () => cursor.classList.remove("is-on"));
  at(S + 9.5, () => play());
}

function still() {
  stop();
  reset();
  for (const m of msgs) m.hidden = false;
  for (const slug of ["identity", "website", "product"]) born(slug, slug === "product");
  for (const g of $$(".studio-mark-grounds")) g.classList.remove("is-empty");
  $("[data-hx-name]").textContent = NAME;
  for (const c of $$("[data-hx-card]")) c.classList.remove("is-empty");
  for (const el of $$(".hx-in")) el.classList.add("hx-on");
  agents("replied", innerWidth < 700);
  $("[data-hx-explore]").classList.add("hx-gone");
  $("[data-hx-done]").classList.remove("hx-unborn");
  setCount(3);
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
reset();
if (calm.matches) still();
