import { QIcon } from "../bricks/icons.js";
import { mountFigures, runFigures, figureOf } from "../bricks/figures.js";

const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const I = (name) => QIcon.icon(name);
const E = (name, size = 34) => QIcon.emblem(name, size).replaceAll("qemblem-cuts-", "qemblem-story-");

const A = {
  co: { fig: "crown", c: "gold", name: "Co-Founder" },
  cs: { fig: "heart", c: "pink", name: "Kundeservice" },
  books: { fig: "star", c: "orange", name: "Bogholder" },
  web: { fig: "bolt", c: "purple", name: "Webdesign" },
  brand: { fig: "cloud", c: "sky", name: "Visuel identitet" },
  market: { fig: "moon", c: "blue", name: "Marked" },
  product: { fig: "puzzle", c: "green", name: "Produkt" },
};
const fig = (a, size, act = "Idle", ask = "") => `<span class="figure x-fg" style="--figure-size:${size}px;width:${size}px;height:${size}px" data-fig="${a.fig}" data-c="${a.c}" data-act="${act}"${ask ? ` data-ask="${ask}"` : ""}><span class="x-cv"><img src="/cast/v4/${a.fig}-${a.c}.webp" alt="" draggable="false"><svg viewBox="0 0 100 100"></svg></span></span>`;
const wave = (word) => `<span class="status-wave">${[...word].map((ch, i) => `<span class="status-wave-letter" style="--wave-delay:${(i * 37.5) % 1400 - 1400}ms">${ch === " " ? "&nbsp;" : ch}</span>`).join("")}</span>`;
const avatar = (initials, colour) => `<span class="person-avatar" style="--person-color:${colour}">${initials}</span>`;

const toolbar = (open) => `<div class="rail-toolbar">
  <button type="button" class="rail-company" tabindex="-1"><span class="rail-company-name">Lerhave</span><span class="rail-company-chevron">${I("chevron-down")}</span></button>
  <button type="button" class="rail-apps icon-button${open ? " is-open" : ""}" tabindex="-1">${I("grid")}</button>
  <div class="rail-search"><button type="button" class="rail-search-toggle" tabindex="-1">${I("search")}</button></div>
  <a class="rail-add icon-button">${I("plus")}</a>
</div>`;
const APPS = [["mail", "Postkasse", "#2047bd"], ["members", "Medlemmer", "#a145f7"], ["bank", "Bank", "#0fbd59"], ["board", "Koncepter", "#fcb51b"], ["globe", "Hjemmesider", "#2047bd"], ["spark", "Nyt", "#f96e2d"]];
const drawer = () => `<div class="rail-apps-drawer"><div><div class="rail-apps-grid">${APPS.map(([e, n, c], i) => `<a class="rail-app" style="--i:${i};--app-colour:${c}"><span class="rail-app-stand">${E(e)}</span><span class="rail-app-name">${n}</span></a>`).join("")}</div></div></div>`;
const row = (a, line, { tone = "", working = false, act = "Idle", ask = "", cls = "" } = {}) => `<a class="rail-row rail-row-agent ${cls}" data-agent="${a.name}">
  <span class="rail-row-stand">${fig(a, 50, act, ask)}${working ? `<span class="rail-row-status"></span>` : ""}</span>
  <span class="rail-row-copy"><strong>${a.name}</strong><small${tone ? ` class="rail-row-line is-${tone}"` : ""}>${line}</small></span>
</a>`;
const section = (title, rows, cls = "") => `<section class="rail-section ${cls}"><div class="rail-section-title">${title}</div><div class="rail-section-list">${rows}</div></section>`;
const rail = (inner, { drawerOn = false, coActive = true } = {}) => `<nav class="rail">${toolbar(drawerOn)}${drawerOn ? drawer() : ""}<div class="rail-scroll">
  <div class="rail-cofounder"><a class="cofounder-home${coActive ? " active" : ""}"><span class="cofounder-stand">${fig(A.co, 82)}</span><strong>Co-Founder</strong></a></div>${inner}</div>
  <div class="rail-footer"><div class="account-menu account-menu-rail"><button type="button" class="account-trigger" tabindex="-1"><span class="account-chip">D</span><span class="account-trigger-name">Daniel</span></button></div></div></nav>`;
const agentMsg = (paras, cls = "", who = "") => `<div class="message from-agent ${cls}">${who ? `<div class="message-author">${who}</div>` : ""}${paras.map((p) => `<div class="bubble"><div class="message-prose"><p>${p}</p></div></div>`).join("")}</div>`;
const mineMsg = (text, cls = "", who = "") => `<div class="message mine ${cls}">${who ? `<div class="message-author">${who}</div>` : ""}<div class="bubble"><div class="text">${text}</div></div></div>`;
const working = (a, verb = "arbejder") => `<div class="message from-agent thread-activity is-arriving">${fig(a, 40, "Working")}<span class="status-caption is-shown"><span class="status-caption-name">${a.name}</span> ${verb}</span></div>`;
const composer = () => `<div class="thread-foot"><footer class="composer"><div class="composer-shell">
  <div class="composer-field"><div class="composer-input is-placeholder">Besked…</div></div>
  <button type="button" class="composer-more icon-button" tabindex="-1">${I("plus")}</button>
  <button type="button" class="composer-mic" tabindex="-1">${I("mic")}</button>
  <button type="button" class="composer-send" disabled tabindex="-1">${I("send")}</button></div></footer></div>`;
const thread = () => `<div class="thread"><div class="thread-body"><div class="thread-conversation"><div class="messages is-bottom"><div class="messages-log"></div></div>${composer()}</div></div></div>`;
const PTR = `<span class="story-ptr" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 3l14 8-6.2 1.6L10 19z" fill="#171716" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></span>`;

const scenes = [];
function scene(root, { w, h, narrow, draw, play, big }) {
  const s = { root, timers: [], playing: false, layout: "", big };
  s.at = (t, fn) => { if (quiet) fn(); else s.timers.push(setTimeout(fn, t * 1000)); };
  const fit = () => {
    const wide = root.clientWidth >= 720 || !narrow;
    const L = wide ? { w, h } : narrow;
    const layout = wide ? "wide" : "narrow";
    if (layout !== s.layout) { s.layout = layout; s.reset(); }
    const q = $(".q", root);
    if (q) { q.style.width = `${L.w}px`; q.style.height = `${L.h}px`; q.style.setProperty("--q-zoom", String(root.clientWidth / L.w)); }
  };
  s.reset = () => {
    s.timers.forEach(clearTimeout); s.timers = []; s.playing = false; runFigures(root, false);
    root.innerHTML = `<div class="q story-q is-${s.layout}">${draw(s.layout)}</div>${s.big ? `<div class="stage-ag">${fig(s.big, 160)}</div>` : ""}`;
    mountFigures(root);
    const q = $(".q", root), L = s.layout === "wide" ? { w, h } : narrow;
    q.style.width = `${L.w}px`; q.style.height = `${L.h}px`; q.style.setProperty("--q-zoom", String(root.clientWidth / L.w));
  };
  s.start = () => { if (s.playing) return; s.playing = true; runFigures(root, true); play(s.at, $(".q", root), s, figureOf($(".stage-ag .x-fg", root))); };
  new ResizeObserver(fit).observe(root);
  fit();
  scenes.push(s);
  return s;
}
const seen = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const s = scenes.find((x) => x.root === e.target);
    if (!s) continue;
    if (e.intersectionRatio >= 0.5) s.start();
    else if (!e.isIntersecting && s.playing) s.reset();
  }
}, { threshold: [0, 0.5] });

const log = (q) => $(".messages-log", q);
const push = (q, html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); const el = t.content.firstElementChild; log(q).append(el); mountFigures(el); runFigures(el, true); return el; };
const arrive = (el) => { el.classList.add("is-arriving"); return el; };
function typeInto(at, el, text, t0, step = 0.04) {
  at(t0, () => { el.classList.remove("is-placeholder"); el.textContent = ""; });
  [...text].forEach((_, i) => at(t0 + 0.02 + i * step, () => { el.textContent = text.slice(0, i + 1); }));
  return t0 + text.length * step + 0.1;
}
function pointTo(at, q, target, t, done) {
  let p = $(".story-ptr", q);
  if (!p) { q.insertAdjacentHTML("beforeend", PTR); p = $(".story-ptr", q); }
  const where = () => { const a = q.getBoundingClientRect(), b = target().getBoundingClientRect(), z = Number(q.style.getPropertyValue("--q-zoom")) || 1; return [(b.left - a.left + b.width * 0.5) / z, (b.top - a.top + b.height * 0.6) / z]; };
  at(t - 1.1, () => { const [x, y] = where(); p.style.transition = "none"; p.style.transform = `translate(${x + 160}px, ${y + 120}px)`; p.classList.add("in"); });
  at(t - 1.0, () => { const [x, y] = where(); p.style.transition = "opacity .2s, transform .9s cubic-bezier(.2,.7,.2,1)"; p.style.transform = `translate(${x}px, ${y}px)`; });
  at(t, () => { p.classList.add("tap"); done(); });
  at(t + 0.8, () => p.classList.remove("in", "tap"));
}

const HIRES = [["Kunder og forretning", [A.cs, A.books, A.market]], ["Produkt og brand", [A.brand, A.web]]];
const IDEA = "Håndlavet keramik fra vores eget værksted, solgt på nettet";
function hireScene(root) {
  const auto = root.hasAttribute("data-auto");
  const s = scene(root, {
    w: 1180, h: 614, narrow: { w: 400, h: 700 },
    draw: (layout) => layout === "narrow"
      ? `<div class="frame"><div class="story-strip">${fig(A.co, 40)}<span class="strip-co">Co-Founder</span></div><div class="body"><div class="main">${thread()}</div></div></div>`
      : `<div class="frame${auto ? " is-top" : ""}" style="--rail-width:300px"><div class="body">${rail(HIRES.map(([t]) => section(t, "", "is-empty")).join(""))}<div class="main">${thread()}</div></div></div>`,
    play: (at, q, s, big) => {
      const narrow = s.layout === "narrow";
      const input = $(".composer-input", q), send = $(".composer-send", q);
      let t = 0.5;
      if (!auto) {
        t = typeInto(at, input, IDEA, 0.35, 0.028);
        at(t, () => { send.disabled = false; });
        t += 0.35;
      }
      at(t, () => { input.textContent = "Besked…"; input.classList.add("is-placeholder"); send.disabled = true; arrive(push(q, mineMsg(IDEA))); });
      let busy;
      at(t + 0.55, () => { busy = push(q, working(A.co)); big?.set("Working"); });
      at(t + 1.75, () => { busy?.remove(); big?.set("Idle"); arrive(push(q, agentMsg(["Godt. Lerhave skal sælge håndlavet keramik på nettet.", "Jeg ansætter et lille hold, så vi kan gå i gang med det samme."]))); });
      let h = t + 2.55;
      const lists = $$(".rail-section", q), bar = $(".story-strip", q);
      HIRES.forEach(([, agents], si) => agents.forEach((a) => {
        at(h, () => {
          if (narrow) {
            bar.insertAdjacentHTML("beforeend", `<span class="strip-m is-new">${fig(a, 40)}<b>${a.name.split(" ")[0]}</b></span>`);
            const el = bar.lastElementChild; mountFigures(el); runFigures(el, true);
            return;
          }
          const list = $(".rail-section-list", lists[si]);
          lists[si].classList.remove("is-empty");
          list.insertAdjacentHTML("beforeend", row(a, "Ansat i dag", { cls: "is-hired" }));
          const el = list.lastElementChild; mountFigures(el); runFigures(el, true);
          at(1.3, () => { $("small", el).innerHTML = wave("Arbejder"); $(".rail-row-stand", el).insertAdjacentHTML("beforeend", `<span class="rail-row-status"></span>`); figureOf($(".x-fg", el))?.set("Working"); });
        });
        h += 0.62;
      }));
      at(h + 0.5, () => arrive(push(q, agentMsg(["Kundeservice svarer kunderne, og Bogholderen holder styr på regnskabet. Marked ser på andre butikker. Visuel identitet tegner Lerhaves udtryk, og Webdesign bygger butikken.", "Hvem forestiller du dig køber kopperne?"]))));
    },
  });
  if (auto && !quiet) {
    root.classList.add("is-rising");
    const go = () => requestAnimationFrame(() => { root.classList.add("is-risen"); s.start(); });
    if (document.readyState === "complete") go(); else addEventListener("load", go, { once: true });
  }
}

const NAMES = ["Lerhave", "Drejeværk", "Ler & Lys"];
function askScene(root) {
  const s = scene(root, {
    w: 680, h: 470, narrow: { w: 400, h: 560 }, big: A.brand,
    draw: () => `<div class="frame is-top"><div class="body"><div class="main">${thread()}</div></div></div>`,
    play: (at, q, _s, big) => {
      push(q, agentMsg(["Jeg har tegnet tre navne til kassen og butikken."]));
      at(0.6, () => big?.set("Waiting", "question"));
      const card = push(q, `<article class="interaction-card surface-question state-waiting is-asking is-arriving">
        <div class="interaction-ask">
          <div class="interaction-call"><span class="interaction-figure">${fig(A.brand, 30, "Waiting", "question")}</span><strong>Visuel identitet spørger dig</strong></div>
          <h3 class="interaction-title">Hvilket navn skal stå på kassen?</h3>
          <div class="interaction-body"><div class="message-prose"><p>Vælg ét, så bygger jeg resten af udtrykket omkring det.</p></div></div>
        </div>
        <div class="interaction-options">${NAMES.map((n) => `<button type="button" class="btn" data-name="${n}">${n}</button>`).join("")}</div>
        <div class="interaction-actions"><span class="interaction-own"><span class="interaction-field is-placeholder">Noget andet…</span><button type="button" class="interaction-send" disabled tabindex="-1">${I("send")}</button></span><button type="button" class="btn interaction-quiet" tabindex="-1">Spring over</button></div>
      </article>`);
      let answered = false;
      const answer = (name) => {
        if (answered) return; answered = true;
        s.timers.forEach(clearTimeout); s.timers = [];
        const ex = document.createElement("template");
        ex.innerHTML = `<article class="interaction-card surface-question state-answered is-exchange is-decided">
          <div class="interaction-ask bubble"><h3 class="interaction-title">Hvilket navn skal stå på kassen?</h3></div>
          <p class="interaction-result is-said mine"><span class="interaction-chosen bubble">${name}</span></p></article>`;
        card.replaceWith(ex.content.firstElementChild);
        $(".story-ptr", q)?.classList.remove("in", "tap");
        big?.set("Working");
        const later = (t, fn) => { if (quiet) fn(); else s.timers.push(setTimeout(fn, t * 1000)); };
        let busy;
        later(0.6, () => { busy = push(q, working(A.brand, "tegner")); });
        later(2.2, () => { busy?.remove(); big?.set("Idle"); big?.play("hooray"); arrive(push(q, agentMsg([`Så bliver det ${name}. Jeg sætter det på kassen, i butikken og på hjemmesiden.`]))); });
      };
      for (const b of $$(".interaction-options .btn", card)) b.addEventListener("click", () => answer(b.dataset.name));
      pointTo(at, q, () => $('.interaction-options .btn[data-name="Lerhave"]', card), 3.6, () => answer("Lerhave"));
    },
  });
}

const COMPANY = [
  ["Kunder og forretning", [[A.cs, wave("Arbejder"), { working: true, act: "Working" }], [A.market, "Venter på dig", { tone: "waiting", act: "Waiting", ask: "question", cls: "is-focus" }], [A.books, "Næste: Regnskab · 17.00"]]],
  ["Produkt og brand", [[A.brand, wave("Arbejder"), { working: true, act: "Working" }], [A.web, "Bruger sin computer", { act: "AtComputer" }], [A.product, "Ansat i dag"]]],
];
const BARS = [32, 41, 38, 52, 47, 61, 58, 72, 69, 84, 80, 96];
const appPage = () => `<section class="side-panel is-page"><div class="side-panel-body"><div class="story-app">
  <div class="story-app-h"><span class="story-app-em" style="--app-colour:#0fbd59">${E("bank", 30)}</span><div><b>Lerhave i dag</b><small>Bank · læst fra banken</small></div></div>
  <div class="story-stats"><div><small>I banken</small><b>84.200 kr.</b></div><div><small>Salg i november</small><b>29.930 kr.</b></div><div><small>Mails besvaret i dag</small><b>14</b></div></div>
  <div class="story-chart">${BARS.map((v, i) => `<i style="--v:${v}%;--i:${i}"></i>`).join("")}</div>
  <div class="story-chart-l"><span>1. nov</span><span>i dag</span></div>
</div></div>
<div class="question-dock is-folded"><button type="button" class="question-dock-pill" tabindex="-1"><span class="question-dock-figure">${fig(A.market, 26, "Waiting", "question")}</span><span class="question-dock-pill-label">Marked spørger dig</span></button></div></section>`;
function wholeScene(root) {
  scene(root, {
    w: 1280, h: 666, narrow: { w: 400, h: 820 },
    draw: (layout) => layout === "wide"
      ? `<div class="story-cam"><div class="frame is-whole"><div class="body">${rail(COMPANY.map(([t, rows]) => section(t, rows.map(([a, l, o]) => row(a, l, o)).join(""))).join(""), { drawerOn: true, coActive: false })}<div class="main">${appPage()}</div></div></div></div>`
      : `<div class="story-cam"><div class="frame is-whole is-narrow-whole"><div class="story-strip is-team"><span class="strip-m">${fig(A.co, 40)}<b>Co-Founder</b></span>${COMPANY.flatMap(([, rows]) => rows).map(([a, l, o]) => `<span class="strip-m${o?.cls ? " " + o.cls : ""}">${fig(a, 40, o?.act || "Idle", o?.ask || "")}<b>${a.name.split(" ")[0]}</b><i class="${o?.tone === "waiting" ? "is-waiting" : o?.working ? "is-working" : ""}"></i></span>`).join("")}</div><div class="main">${appPage()}</div></div></div>`,
    play: (at, q, s) => {
      const cam = $(".story-cam", q), focus = $(".is-focus", q);
      const dock = $(".question-dock", q);
      if (dock) dock.style.visibility = "hidden";
      const flat = root.classList.contains("whole-stage");
      const qr = q.getBoundingClientRect(), fr = focus.getBoundingClientRect(), z = Number(q.style.getPropertyValue("--q-zoom")) || 1;
      const cx = (fr.left - qr.left + fr.width / 2) / z, cy = (fr.top - qr.top + fr.height / 2) / z;
      const W = q.offsetWidth, H = q.offsetHeight;
      cam.style.transformOrigin = `${cx}px ${cy}px`;
      cam.style.transition = "none";
      const k = 2, clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
      const tx = clamp(W / 2 - cx, W - cx - (W - cx) * k, cx * (k - 1)), ty = clamp(H / 2 - cy, H - cy - (H - cy) * k, cy * (k - 1));
      if (flat) requestAnimationFrame(() => root.classList.add("is-live"));
      if (!flat) {
        cam.style.transform = `translate(${tx}px, ${ty}px) scale(${k})`;
        void cam.offsetWidth;
        at(0.5, () => { cam.style.transition = "transform 2.4s cubic-bezier(.65,0,.35,1)"; cam.style.transform = "none"; });
      }
      at(flat ? 1.9 : 2.9, () => { $(".rail-apps-drawer", q)?.classList.add("is-open"); $(".rail-apps", q)?.classList.add("is-open"); });
      at(flat ? 2.3 : 3.4, () => { $$(".story-chart i", q).forEach((b) => b.classList.add("in")); });
      at(flat ? 3.4 : 4.2, () => { if (dock) { dock.style.visibility = ""; dock.classList.add("is-arriving"); } });
    },
  });
}

function togetherScene(root) {
  scene(root, {
    w: 760, h: 560, narrow: { w: 400, h: 700 }, big: A.books,
    draw: () => `<div class="frame"><div class="body"><div class="main">${thread()}</div></div></div>`,
    play: (at, q, _s, big) => {
      const people = { maya: ["M", "#e05d8e", "Maya"], daniel: ["D", "#3f74d6", "Daniel"] };
      const said = (who, text) => arrive(push(q, `<div class="message mine story-person"><div class="message-author">${people[who][2]}</div><div class="story-said"><div class="bubble"><div class="text">${text}</div></div>${avatar(people[who][0], people[who][1])}</div></div>`));
      let busy;
      at(0.4, () => said("maya", "Kan vi få en mørk glasur med i serien?"));
      at(1.4, () => { busy = push(q, working(A.brand)); });
      at(3.0, () => { busy?.remove(); arrive(push(q, agentMsg(["Ja. Jeg laver Nat: mørk og blank. Den ligger i butikken i morgen."], "", "Visuel identitet"))); });
      at(4.4, () => said("daniel", "Hvad skal en kop koste?"));
      at(5.4, () => { busy = push(q, working(A.books, "regner")); big?.set("Working"); });
      at(7.0, () => { busy?.remove(); big?.set("Idle"); big?.play("hooray"); arrive(push(q, agentMsg(["329 kr. Så bliver der 119 kr. tilbage pr. kop, når ler, brænding og fragt er betalt."], "", "Bogholder"))); });
    },
  });
}

for (const r of $$('[data-scene="hire"]')) hireScene(r);
for (const r of $$('[data-scene="ask"]')) askScene(r);
for (const r of $$('[data-scene="whole"]')) wholeScene(r);
for (const r of $$('[data-scene="together"]')) togetherScene(r);
for (const s of scenes) seen.observe(s.root);

const zoomOf = (q) => Number(q.style.getPropertyValue("--q-zoom")) || 1;
function fitAll(root) {
  for (const q of $$(".q[data-w]", root)) {
    const w = Number(q.dataset.w), z = q.parentElement.clientWidth / w;
    q.style.width = `${w}px`;
    if (q.dataset.h) q.style.height = `${q.dataset.h}px`;
    else if (q.dataset.fill) q.style.height = `${q.parentElement.clientHeight / z}px`;
    q.style.setProperty("--q-zoom", String(z));
  }
}
function live(root, { draw, play, keep = false }) {
  const s = { root, timers: [], playing: false };
  s.at = (t, fn) => { if (quiet) fn(); else s.timers.push(setTimeout(fn, t * 1000)); };
  s.reset = () => {
    if (keep && s.done) return;
    s.timers.forEach(clearTimeout); s.timers = []; s.playing = false; runFigures(root, false);
    dropLifts(root);
    root.innerHTML = draw(); mountFigures(root); fitAll(root);
  };
  s.start = () => { if (s.playing) return; s.playing = true; s.done = true; runFigures(root, true); play(s.at, root, s); };
  new ResizeObserver(() => fitAll(root)).observe(root);
  s.reset();
  scenes.push(s);
  seen.observe(root);
  return s;
}
const offsetIn = (q, el, base) => { const z = zoomOf(q), a = base.getBoundingClientRect(), b = el.getBoundingClientRect(); return { top: (b.top - a.top) / z, h: b.height / z }; };

const MACRO = [
  ["Kunder og forretning", [[A.cs, "Svarer på fire mails"], [A.books, "Bogfører november"], [A.market, "Ser på andre butikker"]]],
  ["Produkt og brand", [[A.brand, "Tegner logoet"], [A.web, "Bygger forsiden"]]],
];
function lift(host, from, html, z, cls) {
  const h = host.getBoundingClientRect(), a = from.getBoundingClientRect();
  const el = document.createElement("div");
  el.className = `so-lift ${cls}`;
  el.innerHTML = `<div class="q so-q" style="--q-zoom:${z}">${html}</div>`;
  Object.assign(el.style, { left: `${a.left - h.left}px`, top: `${a.top - h.top}px` });
  host.append(el); mountFigures(el); runFigures(el, true);
  return { el, a, h };
}
const dropLifts = (root) => { for (const e of root.closest("section")?.querySelectorAll(".so-lift") || []) e.remove(); };
function macroScene(root) {
  live(root, {
    draw: () => `<div class="q macro-q" data-w="320" data-fill="1"><div class="frame"><nav class="rail macro-rail" style="--rail-width:320px"><div class="macro-cam"><div class="rail-cofounder"><a class="cofounder-home active"><span class="cofounder-stand">${fig(A.co, 82)}</span><strong>Co-Founder</strong></a></div>${MACRO.map(([t]) => section(t, "", "is-empty")).join("")}</div></nav></div></div>`,
    play: (at, root) => {
      const q = $(".q", root), cam = $(".macro-cam", q), lists = $$(".rail-section", q);
      const view = () => root.clientHeight / zoomOf(q);
      const follow = (el) => {
        const o = offsetIn(q, el, cam);
        const full = cam.getBoundingClientRect().height / zoomOf(q);
      const ty = Math.max(Math.min(0, view() - full - 40), Math.min(0, view() * 0.56 - (o.top + o.h / 2)));
        cam.style.transform = `translateY(${ty}px)`;
      };
      let t = 0.45;
      MACRO.forEach(([, agents], si) => agents.forEach(([a, line]) => {
        at(t, () => {
          lists[si].classList.remove("is-empty");
          const list = $(".rail-section-list", lists[si]);
          list.insertAdjacentHTML("beforeend", row(a, "Ansat i dag", { cls: "is-hired" }));
          const el = list.lastElementChild; mountFigures(el); runFigures(el, true);
          follow(el);
          at(1.15, () => { $("small", el).innerHTML = wave(line); $(".rail-row-stand", el).insertAdjacentHTML("beforeend", `<span class="rail-row-status"></span>`); figureOf($(".x-fg", el))?.set("Working"); });
        });
        t += 1.3;
      }));
      at(t + 0.75, () => {
        const rows = $$(".rail-row", q), from = rows[rows.length - 1], host = root.closest(".so-body");
        if (!from || !host) return;
        const z = zoomOf(q), { el, a, h } = lift(host, from, `<div class="so-card">${row(A.web, wave("Bygger forsiden"), { working: true, act: "Working" })}</div>`, z, "is-card");
        from.classList.add("is-slot");
        $(".so-card", el).style.width = `${560 / z}px`;
        void el.offsetWidth;
        el.classList.add("is-out");
        el.style.transform = `translate(${-(a.left - h.left)}px, -18px)`;
        at(0.9, () => figureOf($(".x-fg", el))?.play("hooray"));
      });
    },
  });
}

function decideScene(root) {
  live(root, {
    draw: () => `<div class="decide-fig" aria-hidden="true"><span class="decide-shadow"></span>${fig(A.brand, 320)}</div><div class="decide-card"><div class="q decide-q" data-w="440"><div class="messages"><div class="messages-log"></div></div></div></div>`,
    play: (at, root, s) => {
      const q = $(".q", root), bigBox = $(".decide-fig", root), big = figureOf($(".x-fg", bigBox));
      const card = push(q, `<article class="interaction-card surface-question state-waiting is-asking is-arriving">
        <div class="interaction-ask">
          <div class="interaction-call"><span class="interaction-figure">${fig(A.brand, 30, "Waiting", "question")}</span><strong>Visuel identitet spørger dig</strong></div>
          <h3 class="interaction-title">Hvilket navn skal stå på kassen?</h3>
          <div class="interaction-body"><div class="message-prose"><p>Vælg ét, så bygger jeg resten af udtrykket omkring det.</p></div></div>
        </div>
        <div class="interaction-options">${NAMES.map((n) => `<button type="button" class="btn" data-name="${n}">${n}</button>`).join("")}</div>
        <div class="interaction-actions"><span class="interaction-own"><span class="interaction-field is-placeholder">Noget andet…</span><button type="button" class="interaction-send" disabled tabindex="-1">${I("send")}</button></span><button type="button" class="btn interaction-quiet" tabindex="-1">Spring over</button></div>
      </article>`);
      at(1.05, () => {
        const small = $(".interaction-figure", card), a = small.getBoundingClientRect(), b = bigBox.getBoundingClientRect();
        const k = a.width / b.width, dx = a.left + a.width / 2 - (b.left + b.width / 2), dy = a.top + a.height / 2 - (b.top + b.height / 2);
        bigBox.style.transition = "none";
        bigBox.style.transform = `translate(${dx}px, ${dy}px) scale(${k})`;
        bigBox.classList.add("is-out");
        small.classList.add("is-gone");
        big?.set("Waiting", "question");
        void bigBox.offsetWidth;
        bigBox.style.transition = "transform 1.05s cubic-bezier(.34,1.32,.5,1)";
        bigBox.style.transform = "none";
        root.classList.add("is-out");
      });
      let answered = false;
      const answer = (name) => {
        if (answered) return; answered = true;
        const ex = document.createElement("template");
        ex.innerHTML = `<article class="interaction-card surface-question state-answered is-exchange is-decided">
          <div class="interaction-ask bubble"><h3 class="interaction-title">Hvilket navn skal stå på kassen?</h3></div>
          <p class="interaction-result is-said mine"><span class="interaction-chosen bubble">${name}</span></p></article>`;
        card.replaceWith(ex.content.firstElementChild);
        $(".story-ptr", q)?.classList.remove("in", "tap");
        big?.set("Working");
        let busy;
        s.at(0.45, () => { busy = push(q, working(A.brand, "tegner")); });
        s.at(1.75, () => { busy?.remove(); big?.set("Idle"); big?.play("hooray"); arrive(push(q, agentMsg([`Så bliver det ${name}. Jeg sætter det på kassen, i butikken og på hjemmesiden.`]))); });
      };
      for (const b of $$(".interaction-options .btn", card)) b.addEventListener("click", () => { s.timers.forEach(clearTimeout); s.timers = []; answer(b.dataset.name); });
      pointTo(at, q, () => $('.interaction-options .btn[data-name="Lerhave"]', card), 3.7, () => answer("Lerhave"));
    },
  });
}

const MAIL = [
  ["AK", "#e05d8e", "Anna K.", "Hvor er min ordre?", "07.12", "Den blev sendt i går. Du har den torsdag."],
  ["EL", "#3f74d6", "Erik L.", "Sender I til Norge?", "07.30", "Ja. Fragten til Norge er 89 kr."],
  ["MS", "#a145f7", "Mette S.", "Kan jeg få koppen i sort?", "07.41", "Ja. Den sorte kommer i butikken i morgen."],
  ["SH", "#0fbd59", "Sofie H.", "Laver I gaveindpakning?", "07.55", "Ja, og det er gratis. Skriv det i kurven."],
  ["CL", "#f96e2d", "Café Ler", "Vi vil gerne købe 40 kopper.", "07.58", ""],
];
const mailApp = (when, note) => `<div class="mail-col"><div class="mail-when"><b>${when}</b><span>${note}</span></div><div class="mail-win"><div class="q mail-q" data-w="560" data-h="545"><div class="frame"><section class="side-panel is-page">
  <header class="side-panel-header"><span class="side-panel-emblem" style="--app-colour:#2047bd">${E("mail", 26)}</span><span class="side-panel-copy"><span class="side-panel-title">Postkasse</span><span class="side-panel-by">Kundeservice · Lerhave</span></span><span class="mx-count"><b>5</b> nye</span></header>
  <div class="side-panel-body"><div class="mx-list">${MAIL.map(([ini, c, n, subj, t]) => `<div class="mx-row is-unread"><span class="person-avatar" style="--person-color:${c}">${ini}</span><div class="mx-copy"><div class="mx-top"><b>${n}</b><time>${t}</time></div><span class="mx-subj">${subj}</span><span class="mx-reply"></span></div><span class="mx-state"><i class="mx-dot"></i></span></div>`).join("")}</div>
  <div class="question-dock is-folded" style="visibility:hidden"><button type="button" class="question-dock-pill" tabindex="-1"><span class="question-dock-figure">${fig(A.cs, 26, "Waiting", "question")}</span><span class="question-dock-pill-label">Kundeservice spørger dig</span></button></div></div>
</section></div></div></div></div>`;
function mailScene(root) {
  live(root, {
    draw: () => mailApp("08.00", "Fem nye mails.") + mailApp("12.00", "Fire besvaret. Én venter på dig."),
    play: (at, root) => {
      const after = $$(".mail-col", root)[1], rows = $$(".mx-row", after), count = $(".mx-count b", after);
      rows.forEach((r, i) => {
        const [, , , , , reply] = MAIL[i];
        at(0.6 + i * 0.95, () => {
          r.classList.remove("is-unread");
          if (reply) {
            r.classList.add("is-done");
            $(".mx-reply", r).innerHTML = `${fig(A.cs, 22)}<span>${reply}</span>`;
            $(".mx-state", r).innerHTML = `<span class="mx-chip is-ok">Besvaret</span>`;
          } else {
            r.classList.add("is-wait");
            $(".mx-reply", r).innerHTML = `${fig(A.cs, 22, "Waiting", "question")}<span>Må jeg give 10 % rabat på 40 kopper?</span>`;
            $(".mx-state", r).innerHTML = `<span class="mx-chip is-wait">Venter på dig</span>`;
          }
          mountFigures(r); runFigures(r, true);
          count.textContent = String(4 - i > 0 ? 4 - i : 0);
        });
      });
      at(0.6 + 5 * 0.95 + 0.2, () => { $(".mx-count", after).innerHTML = "<b>1</b> til dig"; $(".mx-count", after).classList.add("is-you"); });
    },
  });
}

const SITE_BLOCKS = `<div class="lh-browser"><div class="lh-bar"><i></i><i></i><i></i><span class="lh-url">lerhave.qorpera.com</span></div><div class="lh-site">
  <nav class="lh-b lh-nav"><b>Lerhave</b><span>Kopper</span><span>Skåle</span><span>Værkstedet</span><span class="lh-cart">Kurv</span></nav>
  <div class="lh-hero"><div class="lh-b lh-copy"><h4>Kopper, drejet i hånden.</h4><p>Fra vores værksted på Nørrebro. Hver kop er lidt forskellig.</p><span class="lh-btn">Se kopperne</span></div><div class="lh-b lh-pic"><span class="lh-cup big"></span></div></div>
  <div class="lh-grid">${[["#b5583a", "Rust", "329 kr."], ["#d9c7a6", "Sand", "329 kr."], ["#6f8a5b", "Mos", "349 kr."], ["#24303b", "Nat", "349 kr."]].map(([c, n, p]) => `<div class="lh-b lh-item"><div class="lh-tile"><span class="lh-cup" style="--cup:${c}"></span></div><b>${n}</b><small>${p}</small></div>`).join("")}</div>
</div></div>`;
function siteScene(root) {
  live(root, {
    draw: () => `<div class="q site-q" data-w="1200" data-h="600"><div class="frame"><div class="body"><div class="main"><div class="thread"><div class="thread-body has-beside">
      <div class="thread-conversation"><div class="messages is-bottom"><div class="messages-log"></div></div>${composer()}</div>
      <section class="side-panel site-panel"><header class="side-panel-header"><span class="side-panel-emblem" style="--app-colour:#2047bd">${E("globe", 26)}</span><span class="side-panel-copy"><span class="side-panel-title">Lerhave · forside</span><span class="side-panel-by" data-by>Webdesign · udkast</span></span><span class="site-chip">Udkast</span></header>
      <div class="side-panel-body">${SITE_BLOCKS}</div></section>
    </div></div></div></div></div></div>`,
    play: (at, root, s) => {
      const q = $(".q", root);
      at(0.2, () => arrive(push(q, agentMsg(["Jeg bygger Lerhaves forside på min computer. Du kan se med her ved siden af."], "", "Webdesign"))));
      let busy;
      at(0.9, () => { busy = push(q, working(A.web, "bygger")); });
      $$(".lh-b", q).forEach((b, i) => at(1.15 + i * 0.36, () => b.classList.add("in")));
      let card;
      at(4.5, () => {
        busy?.remove();
        card = arrive(push(q, `<article class="interaction-card thread-ready-card is-asking"><div class="interaction-call"><span class="interaction-figure">${fig(A.web, 30, "Waiting", "question")}</span><strong>Webdesign spørger dig</strong><span class="thread-ready-project">Lerhave</span></div><h3 class="interaction-title">Forsiden er klar. Skal den live?</h3><div class="whats-new-actions"><button type="button" class="btn btn-primary" data-go>Sæt live</button><button type="button" class="btn">Ikke endnu</button></div></article>`));
      });
      const golive = () => {
        const ex = document.createElement("template");
        ex.innerHTML = `<article class="interaction-card is-exchange is-decided"><div class="interaction-ask bubble"><h3 class="interaction-title">Forsiden er klar. Skal den live?</h3></div><p class="interaction-result is-said mine"><span class="interaction-chosen bubble">Sæt live</span></p></article>`;
        card.replaceWith(ex.content.firstElementChild);
        $(".site-chip", q).textContent = "Live"; $(".site-chip", q).classList.add("is-live");
        $("[data-by]", q).textContent = "Webdesign · live";
        $(".lh-browser", q).classList.add("is-live");
        s.at(0.8, () => arrive(push(q, agentMsg(["Lerhave er live. Kunderne kan se den på lerhave.qorpera.com."], "", "Webdesign"))));
        s.at(2.0, () => {
          const from = $(".lh-browser", q);
          if (!from) return;
          const z = zoomOf(q), { el } = lift(root, from, SITE_BLOCKS.replaceAll('class="lh-b ', 'class="lh-b in '), z, "is-site");
          const fr = from.getBoundingClientRect(), qq = $(".so-q", el);
          Object.assign(qq.style, { width: `${fr.width / z}px`, height: `${fr.height / z}px` });
          $(".lh-browser", el).classList.add("is-live");
          $$(".lh-b", el).forEach((b) => b.classList.add("in"));
          $(".lh-url", el).insertAdjacentHTML("afterend", `<span class="so-live">Live</span>`);
          from.style.visibility = "hidden";
          const W = root.clientWidth, H = root.clientHeight;
          void el.offsetWidth;
          el.classList.add("is-out");
          Object.assign(el.style, { left: "0px", top: "0px" });
          Object.assign(qq.style, { width: `${W / z}px`, height: `${H / z}px` });
        });
      };
      pointTo(at, q, () => $("[data-go]", q), 6.3, golive);
    },
  });
}

const TX2 = [["Salg, webshop", 4820, "Salg", "#0fbd59"], ["Keramikhuset, ler", -1240, "Materialer", "#87674c"], ["PostNord", -380, "Fragt", "#2047bd"], ["Salg, webshop", 3150, "Salg", "#0fbd59"], ["Ørsted, ovnens strøm", -410, "Ovn", "#f96e2d"]];
const krs2 = (n) => `${n < 0 ? "−" : "+"}${String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} kr.`;
const dk = (n) => `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} kr.`;
function booksScene(root) {
  const R0 = 7140;
  live(root, {
    draw: () => `<div class="q books-q" data-w="440" data-h="480"><div class="frame"><section class="side-panel is-page">
      <header class="side-panel-header"><span class="side-panel-emblem" style="--app-colour:#0fbd59">${E("bank", 26)}</span><span class="side-panel-copy"><span class="side-panel-title">Bank</span><span class="side-panel-by">Læst fra banken</span></span><span class="bk-who">${fig(A.books, 34)}<span data-who>Bogholder</span></span></header>
      <div class="side-panel-body"><div class="bk-app"><small>Resultat i november</small><strong data-r>${dk(R0)}</strong><div class="bk-list">${TX2.map(([n, v, tag, c]) => `<div class="bk-tx"><span class="bk-n"><b>${n}</b><time>i dag</time></span><span class="bk-tag" style="--t:${c}"><span>${tag}</span></span><span class="bk-amt${v > 0 ? " plus" : ""}">${krs2(v)}</span></div>`).join("")}</div></div></div>
    </section></div></div>`,
    play: (at, root) => {
      const q = $(".q", root), out = $("[data-r]", q), big = figureOf($(".bk-who .x-fg", root)), who = $("[data-who]", q);
      let r = R0;
      at(0.3, () => { big?.set("Working"); who.innerHTML = wave("Bogholder bogfører"); });
      $$(".bk-tx", q).forEach((el, i) => {
        at(0.6 + i * 1.0, () => el.classList.add("in"));
        at(1.1 + i * 1.0, () => {
          el.classList.add("is-booked");
          const from = r; r += TX2[i][1];
          const t0 = performance.now(), to = r;
          const step = (now) => { const k = Math.min(1, (now - t0) / 500); out.textContent = dk(from + (to - from) * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); };
          requestAnimationFrame(step);
          out.classList.remove("bump"); void out.offsetWidth; out.classList.add("bump");
        });
      });
      at(6.4, () => { big?.set("Idle"); big?.play("hooray"); who.textContent = "Bogført i dag"; });
      at(7.0, () => {
        const host = root.closest(".so-body"), app = $(".bk-app", q), label = $(".bk-app > small", q);
        if (!host) return;
        const z = zoomOf(q), { el, a, h } = lift(host, label, `<div class="so-num"><small>Resultat i november</small><strong>${out.textContent}</strong></div>`, z, "is-num");
        app.classList.add("is-out"); out.classList.add("is-slot");
        const w = el.getBoundingClientRect().width, eh = el.getBoundingClientRect().height, st = root.getBoundingClientRect();
        const room = st.left - h.left - 80, k = Math.min(1.5, room / w);
        void el.offsetWidth;
        el.style.transform = `translate(${-(a.left - h.left)}px, ${st.bottom - h.top - eh * k - (a.top - h.top)}px) scale(${k})`;
      });
    },
  });
}

const PEOPLE = { maya: ["M", "#e05d8e", "Maya"], daniel: ["D", "#3f74d6", "Daniel"] };
const screenOf = (who) => `<div class="pair-col"><div class="pair-who">${avatar(PEOPLE[who][0], PEOPLE[who][1])}<b>${PEOPLE[who][2]}</b><span>på sin egen computer</span></div><div class="pair-win"><div class="q pair-q" data-who="${who}" data-w="560" data-h="520"><div class="frame"><div class="pair-top">${fig(A.co, 26)}<b>Lerhave</b><span>· Produkt og brand</span></div><div class="body"><div class="main">${thread()}</div></div></div></div></div></div>`;
function together2Scene(root) {
  live(root, {
    draw: () => screenOf("maya") + screenOf("daniel"),
    play: (at, root) => {
      const qs = $$(".pair-q", root);
      const say = (who, text) => qs.forEach((q) => {
        const p = PEOPLE[who];
        arrive(push(q, q.dataset.who === who ? mineMsg(text) : `<div class="message from-agent story-other"><div class="message-author">${p[2]}</div><div class="story-said">${avatar(p[0], p[1])}<div class="bubble"><div class="text">${text}</div></div></div></div>`));
      });
      const busyAll = (a, verb) => qs.map((q) => push(q, working(a, verb)));
      const reply = (a, text) => qs.forEach((q) => arrive(push(q, agentMsg([text], "", a.name))));
      const typeAt = (who, text, t0) => {
        const q = qs.find((x) => x.dataset.who === who), input = $(".composer-input", q), send = $(".composer-send", q);
        const t = typeInto(at, input, text, t0, 0.035);
        at(t, () => { send.disabled = false; });
        at(t + 0.35, () => { input.textContent = "Besked…"; input.classList.add("is-placeholder"); send.disabled = true; say(who, text); });
        return t + 0.35;
      };
      const fly = (text, t0) => {
        const [mq, dq] = qs;
        const input = $(".composer-input", mq), send = $(".composer-send", mq);
        const t = typeInto(at, input, text, t0, 0.035);
        at(t, () => { send.disabled = false; });
        at(t + 0.35, () => {
          input.textContent = "Besked…"; input.classList.add("is-placeholder"); send.disabled = true;
          const mine = arrive(push(mq, mineMsg(text)));
          const p = PEOPLE.maya;
          const theirs = push(dq, `<div class="message from-agent story-other is-fly-wait"><div class="message-author">${p[2]}</div><div class="story-said">${avatar(p[0], p[1])}<div class="bubble"><div class="text">${text}</div></div></div></div>`);
          at(0.65, () => {
            const z = zoomOf(mq), from = $(".bubble", mine), to = $(".bubble", theirs);
            const { el, a } = lift(root, from, `<div class="message mine"><div class="bubble"><div class="text">${text}</div></div></div>`, z, "is-fly");
            const b = to.getBoundingClientRect(), dx = b.left - a.left, dy = b.top - a.top;
            el.classList.add("is-going");
            const go = el.animate([
              { transform: "translate(0, 0) scale(1)" },
              { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 130}px) scale(1.3)`, offset: 0.5 },
              { transform: `translate(${dx}px, ${dy}px) scale(1)` },
            ], { duration: 1300, easing: "cubic-bezier(.65, 0, .35, 1)", fill: "forwards" });
            const bg = getComputedStyle(to).backgroundColor, fg = getComputedStyle(to).color;
            const b0 = getComputedStyle(from).backgroundColor, f0 = getComputedStyle(from).color;
            $(".bubble", el).animate([{ backgroundColor: b0, color: f0 }, { backgroundColor: b0, color: f0, offset: 0.8 }, { backgroundColor: bg, color: fg }], { duration: 1300, fill: "forwards" });
            go.onfinish = () => { theirs.classList.remove("is-fly-wait"); el.remove(); };
          });
        });
        return t + 0.35 + 1.9;
      };
      let busy = [];
      let t = fly("Kan vi få en mørk glasur med i serien?", 0.4);
      at(t + 0.6, () => { busy = busyAll(A.brand); });
      at(t + 2.0, () => { busy.forEach((b) => b.remove()); reply(A.brand, "Ja. Jeg laver Nat: mørk og blank. Den ligger i butikken i morgen."); });
      t = typeAt("daniel", "Hvad skal en kop koste?", t + 3.0);
      at(t + 0.6, () => { busy = busyAll(A.books, "regner"); });
      at(t + 2.0, () => { busy.forEach((b) => b.remove()); reply(A.books, "329 kr. Så bliver der 119 kr. tilbage pr. kop, når ler, brænding og fragt er betalt."); });
    },
  });
}

const KINDS2 = [["shop", "Webshop"], ["cup", "Café"], ["brush", "Håndværk"], ["code", "App"]];
function startScene(root) {
  live(root, {
    keep: true,
    draw: () => `<div class="q start-q" data-w="460"><div class="start-ask"><span class="hero-crown start-crown">${fig(A.co, 150)}</span><form class="hero-box" action="https://app.qorpera.com"><label class="visually-hidden" for="idea2">Din idé</label><textarea id="idea2" class="hero-idea" name="idea" rows="2" placeholder="Hvad er din idé?"></textarea><div class="hero-row"><button type="button" class="hero-invite" tabindex="-1"><span class="hero-invite-face">${avatar("D", "#3f74d6")}</span>Inviter venner</button><button class="hero-go" type="submit" aria-label="Start din virksomhed">${I("arrow_up")}</button></div></form></div><div class="hero-kinds">${KINDS2.map(([i, n]) => `<button type="button" class="hero-kind" aria-pressed="false" tabindex="-1">${I(i)}${n}</button>`).join("")}</div></div>`,
    play: (at, root) => {
      const q = $(".q", root), ta = $(".hero-idea", q), go = $(".hero-go", q), crown = figureOf($(".start-crown .x-fg", q));
      q.classList.add("is-in");
      let touched = false;
      ta.addEventListener("focus", () => { touched = true; });
      const text = "Håndlavet keramik fra vores eget værksted";
      at(1.4, () => { if (!touched) $$(".hero-kind", q)[0].setAttribute("aria-pressed", "true"); });
      [...text].forEach((_, i) => at(1.9 + i * 0.045, () => { if (!touched) ta.value = text.slice(0, i + 1); }));
      at(1.9 + text.length * 0.045 + 0.3, () => { if (!touched) { go.classList.add("is-hover"); crown?.play("hooray"); } });
    },
  });
}

const FRAGS = {
  machines: () => `<div class="q frag-q" data-w="210"><div class="frag-rail">${row(A.product, "Bruger sin computer", { act: "AtComputer" })}<span class="frag-chip"><i></i>Kører i Danmark</span></div></div>`,
  yours: () => `<div class="q frag-q" data-w="210"><div class="frag-rail"><div class="frag-head"><span class="side-panel-emblem" style="--app-colour:#a145f7">${E("members", 26)}</span><span class="side-panel-copy"><span class="side-panel-title">Medlemmer</span><span class="side-panel-by">Kun dem, du inviterer</span></span></div><div class="frag-faces">${avatar("D", "#3f74d6")}<span class="frag-new">${avatar("M", "#e05d8e")}</span><span class="frag-plus">${I("plus")}</span></div></div></div>`,
  free: () => `<div class="q frag-q" data-w="210"><div class="frag-rail frag-stat"><small>Betalt til Qorpera</small><b>0 kr.</b><span>Indtil du sælger</span></div></div>`,
  rules: () => `<div class="q frag-q" data-w="210"><div class="frag-rail">${row(A.web, "Nye sider går live")}<span class="frag-seg"><button type="button" aria-pressed="true" tabindex="-1">Spørg mig</button><button type="button" aria-pressed="false" tabindex="-1">Selv</button></span></div></div>`,
};
function fragScene(root) {
  live(root, {
    keep: true,
    draw: () => FRAGS[root.dataset.frag](),
    play: (at, root) => {
      if (root.dataset.frag === "rules") {
        const [a, b] = $$(".frag-seg button", root);
        at(0.9, () => { a.setAttribute("aria-pressed", "false"); b.setAttribute("aria-pressed", "true"); });
        at(2.5, () => { a.setAttribute("aria-pressed", "true"); b.setAttribute("aria-pressed", "false"); });
      }
      if (root.dataset.frag === "free") at(0.5, () => $(".frag-stat b", root).classList.add("in"));
      if (root.dataset.frag === "machines") at(0.5, () => $(".frag-chip", root).classList.add("in"));
      if (root.dataset.frag === "yours") at(0.7, () => $(".frag-new", root).classList.add("in"));
    },
  });
}

for (const r of $$('[data-scene="macro"]')) macroScene(r);
for (const r of $$('[data-scene="decide"]')) decideScene(r);
for (const r of $$('[data-scene="mail"]')) mailScene(r);
for (const r of $$('[data-scene="site"]')) siteScene(r);
for (const r of $$('[data-scene="books"]')) booksScene(r);
for (const r of $$('[data-scene="together2"]')) together2Scene(r);
for (const r of $$('[data-scene="start"]')) startScene(r);
for (const r of $$('[data-scene="frag"]')) fragScene(r);

const FAM = [[A.cs, "Svarer på fire mails"], [A.books, "Bogfører november"], [A.web, "Bygger forsiden"]];
function famScene(root) {
  live(root, {
    draw: () => `<div class="q fam-q" data-w="300"><div class="frame"><nav class="rail" style="--rail-width:300px">${toolbar(false)}<div class="rail-scroll"><div class="rail-cofounder"><a class="cofounder-home active"><span class="cofounder-stand">${fig(A.co, 82)}</span><strong>Co-Founder</strong></a></div>${section("Kunder og forretning", "", "is-empty")}</div></nav></div></div>`,
    play: (at, root) => {
      const sec = $(".rail-section", root), list = $(".rail-section-list", sec);
      FAM.forEach(([a, line], i) => at(0.5 + i * 0.75, () => {
        sec.classList.remove("is-empty");
        list.insertAdjacentHTML("beforeend", row(a, "Ansat i dag", { cls: "is-hired" }));
        const el = list.lastElementChild; mountFigures(el); runFigures(el, true);
        at(1.15, () => { $("small", el).innerHTML = wave(line); $(".rail-row-stand", el).insertAdjacentHTML("beforeend", `<span class="rail-row-status"></span>`); figureOf($(".x-fg", el))?.set("Working"); });
      }));
    },
  });
}
for (const r of $$('[data-scene="famapp"]')) famScene(r);

for (const cols of $$("[data-faq]")) {
  $$(".faq-q", cols).forEach((col, c) => $$(".faq-pair", col).forEach((p, j) => p.style.setProperty("--i", String(j * 2 + c))));
  new IntersectionObserver(([e]) => {
    if (e.intersectionRatio >= 0.35) cols.classList.add("is-in");
    else if (!e.isIntersecting) cols.classList.remove("is-in");
  }, { threshold: [0, 0.35] }).observe(cols);
}
