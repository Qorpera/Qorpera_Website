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
const PHOTO = { M: ["/people/maya.jpg", "Maya"], D: ["/people/daniel.jpg", "Daniel"] };
const avatar = (initials, colour) => PHOTO[initials] ? `<span class="person-avatar has-photo" style="--person-color:${colour}"><img src="${PHOTO[initials][0]}" alt="${PHOTO[initials][1]}" draggable="false"></span>` : `<span class="person-avatar" style="--person-color:${colour}">${initials}</span>`;

const toolbar = (open) => `<div class="rail-toolbar">
  <button type="button" class="rail-company" tabindex="-1"><span class="rail-company-name">Lerhave</span><span class="rail-company-chevron">${I("chevron-down")}</span></button>
  <button type="button" class="rail-apps icon-button${open ? " is-open" : ""}" tabindex="-1">${I("grid")}</button>
  <div class="rail-search"><button type="button" class="rail-search-toggle" tabindex="-1">${I("search")}</button></div>
  <a class="rail-add icon-button">${I("plus")}</a>
</div>`;
const APPS = [["mail", "Postkasse", "#2047bd", "mail"], ["members", "Medlemmer", "#a145f7", "members"], ["bank", "Bank", "#0fbd59", "bank"], ["board", "Koncepter", "#fcb51b", "board"], ["globe", "Hjemmesider", "#2047bd", "sites"], ["spark", "Nyheder", "#f96e2d", "news"]];
const BADGES = { mail: 1, news: 2 };
const drawer = (cls = "") => `<div class="rail-apps-drawer${cls}"><div><div class="rail-apps-grid">${APPS.map(([e, n, c, v], i) => `<a class="rail-app${v === "bank" ? " active" : ""}" role="button" tabindex="0" data-view="${v}"${v === "bank" ? ' aria-current="page"' : ""} style="--i:${i};--app-colour:${c}"><span class="rail-app-stand">${E(e)}${BADGES[v] ? `<span class="rail-mention rail-count" data-badge="${v}" aria-hidden="true">${BADGES[v]}</span>` : ""}</span><span class="rail-app-name">${n}</span></a>`).join("")}</div></div></div>`;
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

const WHO = { co: A.co, cs: A.cs, market: A.market, books: A.books, brand: A.brand, web: A.web, product: A.product };
const COMPANY = [
  ["Kunder og forretning", [["cs", wave("Arbejder"), { working: true, act: "Working" }], ["market", "Venter på dig", { tone: "waiting", act: "Waiting", ask: "question", cls: "is-focus" }], ["books", "Næste: Regnskab · 17.00"]]],
  ["Produkt og brand", [["brand", wave("Arbejder"), { working: true, act: "Working" }], ["web", "Bruger sin computer", { act: "AtComputer" }], ["product", "Ansat i dag"]]],
];
const PATHS = {
  inbox: ["M22 12h-6l-2 3h-4l-2-3H2", "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z"],
  at: ["M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z", "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"],
  sent: ["m21 3-7.2 18-3.7-7.1L3 10.2zM10.1 13.9 21 3"],
  show: ["M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0", "M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"],
  hide: ["M10.73 5.08a10.74 10.74 0 0 1 11.2 6.57 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-1.44 2.49", "M14.08 14.16a3 3 0 0 1-4.24-4.24", "M17.48 17.5a10.75 10.75 0 0 1-15.42-5.15 1 1 0 0 1 0-.7 10.75 10.75 0 0 1 4.45-5.14", "m2 2 20 20"],
  copy: ["M8 8h12v13H8Z", "M16 8V3H3v13h5"],
  more: ["M5 12h.01M12 12h.01M19 12h.01"],
  link: ["M9 17H7A5 5 0 0 1 7 7h2", "M15 7h2a5 5 0 1 1 0 10h-2", "M8 12h8"],
  key: ["M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4Z", "M16.5 7.5h.01"],
};
const ic = (name) => PATHS[name] ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="icon">${PATHS[name].map((d) => `<path d="${d}"/>`).join("")}</svg>` : I(name);
const asButton = (html, cls, view) => html.replace(`<a class="${cls}`, `<a role="button" tabindex="0" data-view="${view}" class="${cls}`);
const wrow = (k, line, o) => asButton(row(WHO[k], line, o), "rail-row", k);
const still = (html) => html.replace(" is-arriving", "");

const THREADS = {
  co: { when: "I dag 08.10", log: [["me", "Hvordan går det med Lerhave?"], ["a", ["Godt. Kundeservice har svaret 14 mails i dag, og Bogholderen har bogført november.", "Café Ler vil købe 40 kopper. Kundeservice har skrevet et svar til dem. Det venter på dig i Postkassen."]]] },
  cs: { when: "I dag 07.58", log: [["a", ["Anna K. spurgte efter sin ordre. Den blev sendt i går, så jeg har skrevet, at hun har den torsdag.", "Café Ler vil købe 40 kopper i Sand. Jeg har skrevet et svar. Det ligger i Postkassen, til du siger god for det."]], ["me", "Tak. Jeg kigger på det."]], busy: "svarer på mails" },
  market: { when: "I dag 09.30", log: [["a", ["Jeg har set på 30 keramikbutikker i Danmark. De fleste tager 300 til 400 kr. for en kop, så Lerhave ligger rigtigt.", "Café Ler vil købe 40 kopper. Der er mange caféer som den i København."]]] },
  books: { when: "I dag 08.45", log: [["a", ["Jeg har bogført november til og med i går. Salget er 29.930 kr. indtil nu."]], ["me", "Hvad koster en kop os at lave?"], ["a", ["210 kr. med ler, glasur, brænding og fragt. Så bliver der 119 kr. tilbage på en kop til 329 kr.", "Jeg laver ugens regnskab kl. 17.00."]]] },
  brand: { when: "I dag 10.05", log: [["a", ["Nat er klar: mørk og blank. Jeg har taget billeder af den til butikken."]], ["me", "Kan kassen også være mørk?"], ["a", ["Ja. Jeg har tegnet tre bud på kassen. Du kan se dem under Koncepter."]]], busy: "tegner" },
  web: { when: "I dag 10.20", log: [["a", ["Nat er sat ind i butikken og på forsiden. Det ligger klar under Nyheder, så du kan sætte det live.", "Nu laver jeg en side om værkstedet på min computer."]]], busy: "bygger" },
  product: { when: "I dag 11.02", log: [["a", ["Hej Daniel. Jeg er ansat i dag til at holde styr på kopperne.", "Jeg starter med Rust, Sand, Mos og Nat: hvad de koster, og hvor mange der er på lager."]]] },
};
const MQ = { title: "Hvem skal vi sælge til næste gang?", body: "Café Ler vil købe 40 kopper. Jeg har fundet 12 caféer som den i København.", options: ["Caféer", "Gavebutikker", "Begge dele"] };
const marketReply = (v) => ({ "Caféer": "Godt. Jeg laver en liste over caféerne i København og viser dig den i morgen.", "Gavebutikker": "Godt. Jeg finder de gavebutikker, der sælger keramik, og viser dig dem i morgen.", "Begge dele": "Godt. Jeg laver en liste over caféer og gavebutikker og viser dig den i morgen." })[v] || "Godt. Jeg går i gang og viser dig, hvad jeg finder, i morgen.";
const askCard = (dock) => `<article class="interaction-card surface-question state-waiting${dock ? "" : " is-asking"}">
  ${dock ? "" : `<div class="interaction-call"><span class="interaction-figure">${fig(A.market, 30, "Waiting", "question")}</span><strong>Marked spørger dig</strong></div>`}
  <div class="interaction-ask"><h3 class="interaction-title">${MQ.title}</h3><div class="interaction-body"><div class="message-prose"><p>${MQ.body}</p></div></div></div>
  <div class="interaction-options">${MQ.options.map((o) => `<button type="button" class="btn" data-act="answer" data-value="${o}">${o}</button>`).join("")}</div>
  <div class="interaction-actions"><span class="interaction-own"><input class="interaction-field" type="text" placeholder="Noget andet…" aria-label="Noget andet" data-own><button type="button" class="interaction-send" disabled aria-label="Send" data-act="own">${I("send")}</button></span><button type="button" class="btn interaction-quiet" data-act="skip">Spring over</button></div>
</article>`;
const decided = (m) => `<article class="interaction-card surface-question state-answered is-exchange is-decided"><div class="interaction-ask bubble"><h3 class="interaction-title">${MQ.title}</h3></div>${m.skip ? `<p class="interaction-result">Sprunget over</p>` : `<p class="interaction-result is-said mine"><span class="interaction-chosen bubble">${m.said}</span></p>`}</article>`;
const marketTail = (m) => !m ? askCard(false) : decided(m) + (m.skip ? "" : m.replied ? agentMsg([marketReply(m.said)]) : still(working(A.market)));

const dockPill = () => `<button type="button" class="question-dock-pill" aria-expanded="false" data-act="dock-open"><span class="question-dock-figure">${fig(A.market, 26, "Waiting", "question")}</span><span class="question-dock-pill-label">Marked spørger dig</span></button>`;
const dockOpen = () => `<header class="question-dock-head"><span class="question-dock-figure">${fig(A.market, 34, "Waiting", "question")}</span><span class="question-dock-copy"><strong class="question-dock-title" aria-live="polite">Marked spørger dig</strong></span><button type="button" class="question-dock-button" data-act="dock-fold" title="Skjul spørgsmålet" aria-label="Skjul spørgsmålet">${I("chevron-down")}</button></header><div class="question-dock-card">${askCard(true)}</div>`;
const dock = () => `<aside class="question-dock is-folded" aria-label="Spørgsmål til dig">${dockPill()}</aside>`;

const kr = (n) => `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} kr.`;
const MONTHS = [["jun.", 8400, 6900], ["jul.", 11900, 7400], ["aug.", 14300, 8800], ["sep.", 18600, 9700], ["okt.", 22100, 10900], ["nov.", 29930, 12170]];
const SALDO = [58400, 59100, 61800, 61200, 64900, 66300, 69800, 71400, 74200, 76900, 81100, 84200];
const AHEAD = [84200, 87600, 90100];
const SIDES = {
  in: { total: 29930, avg: 17538, title: "Hvor de kommer fra", cats: [["Webshop", 27480, "#0fbd59"], ["Markeder", 2450, "#7fd8a6"]] },
  out: { total: 12170, avg: 9312, title: "Hvor de går hen", cats: [["Ler og glasur", 6210, "#f26b5e"], ["Fragt", 3140, "#f59a8f"], ["Ovnens strøm", 1640, "#f9c2bc"], ["Æsker", 1180, "#fbe0dc"]] },
};
function chart() {
  const n = SALDO.length + AHEAD.length - 1, W = 600, H = 150, lo = 50000, hi = 95000;
  const x = (i) => (i / n) * W, y = (v) => H - ((v - lo) / (hi - lo)) * H;
  const path = (pts, from) => pts.map((v, i) => `${i ? "L" : "M"}${x(from + i).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const last = SALDO.length - 1;
  return `<div class="bank-chart"><div class="bank-chart-plot"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path class="bank-grid" d="M0 ${y(60000)}H${W}M0 ${y(80000)}H${W}"/><path class="bank-line" d="${path(SALDO, 0)}"/><path class="bank-ahead" d="${path(AHEAD, last)}"/><circle class="bank-dot" r="5" cx="${x(last)}" cy="${y(SALDO[last])}"/></svg>
    <span class="bank-axis bank-axis-y" style="top:${(y(80000) / H * 100).toFixed(1)}%">80.000</span><span class="bank-axis bank-axis-y" style="top:${(y(60000) / H * 100).toFixed(1)}%">60.000</span></div>
    ${["sep.", "okt.", "nov."].map((m, i) => `<span class="bank-axis bank-axis-x" style="left:${(8 + i * 37).toFixed(0)}%">${m}</span>`).join("")}</div>`;
}
const bankOverview = () => {
  const top = Math.max(...MONTHS.flatMap(([, a, b]) => [a, b]));
  return `<div class="bank-overview">
  <section class="bank-saldo" aria-label="Saldo"><div class="bank-saldo-head"><div><span class="bank-label">Saldo</span><div class="bank-amount">${kr(84200)}</div><div class="bank-sub"><span>Disponibel <strong>${kr(84200)}</strong></span><span>Reserveret 0 kr.</span></div></div></div>
    <div class="bank-range" role="group" aria-label="Periode"><button type="button" aria-pressed="true" tabindex="-1">3 måneder</button><button type="button" aria-pressed="false" tabindex="-1">1 år</button></div>
    ${chart()}</section>
  <section class="bank-flow" aria-label="Ind og ud"><div class="bank-flow-head"><h2>Ind og ud</h2><div class="bank-flow-links"><button type="button" class="btn" data-act="bank-tab" data-tab="in">Penge ind</button><button type="button" class="btn" data-act="bank-tab" data-tab="out">Penge ud</button></div></div>
    <div class="bank-bars">${MONTHS.map(([m, a, b]) => `<div class="bank-bar-month"><div class="bank-bar-pair"><span class="bank-bar bank-bar-in" style="height:${(a / top * 100).toFixed(1)}%"></span><span class="bank-bar bank-bar-out" style="height:${(b / top * 100).toFixed(1)}%"></span></div><span class="bank-bar-label">${m}</span><span class="bank-net bank-net-up">+${kr(a - b)}</span></div>`).join("")}</div></section>
</div>`;
};
const bankDetail = (side) => {
  const d = SIDES[side];
  let at = 0;
  const ring = d.cats.map(([, v, c]) => { const a = at; at += v / d.total * 100; return `${c} ${a.toFixed(1)}% ${at.toFixed(1)}%`; }).join(", ");
  return `<div class="bank-detail bank-detail-${side}">
  <div class="bank-detail-head"><div><span class="bank-label">november</span><div class="bank-amount bank-amount-side">${kr(d.total)}</div></div><div class="bank-detail-side"><span class="bank-label">Gennemsnit pr. måned</span><div class="bank-amount-small">${kr(d.avg)}</div></div></div>
  <section class="bank-section"><span class="bank-fold">${d.title}<span class="bank-chevron" aria-hidden="true"></span></span>
    <div class="bank-split"><div class="bank-ring-wrap"><div class="bank-ring" style="background:conic-gradient(${ring})"></div><div class="bank-ring-hole"><span>I alt</span><strong>${kr(d.total)}</strong></div></div>
    <div class="bank-categories">${d.cats.map(([n, v, c]) => `<div class="bank-category"><div class="bank-category-row"><span class="bank-swatch" style="background:${c}"></span><span class="bank-category-name">${n}</span><span class="bank-share">${Math.round(v / d.total * 100)} %</span><span class="bank-category-amount">${kr(v)}</span><span></span></div></div>`).join("")}</div></div></section>
</div>`;
};

const MAILS = [
  ["Anna K.", "Hvor er min ordre?", "Kundeservice: Den blev sendt i går. Du har den torsdag.", "07.12"],
  ["Erik L.", "Sender I til Norge?", "Kundeservice: Ja. Fragten til Norge er 89 kr.", "07.30"],
  ["Mette S.", "Kan jeg få koppen i sort?", "Kundeservice: Ja. Nat kommer i butikken i morgen.", "07.41"],
  ["Sofie H.", "Laver I gaveindpakning?", "Kundeservice: Ja, og det er gratis. Skriv det i kurven.", "07.55"],
];
const CAFE = { who: "Café Ler", subject: "Re: 40 kopper til caféen", draft: "Kundeservice: Hej Café Ler. Vi kan lave 40 kopper i Sand til jer inden 1. december.", asked: "Café Ler: Vi vil gerne købe 40 kopper i Sand.", at: "07.58" };
const mailLine = (who, subject, snippet, at, act = "") => `<li class="mailbox-row${act ? " is-waiting" : ""}" data-find="${`${who} ${subject} ${snippet}`.toLowerCase()}"><span class="mailbox-open"><span class="mailbox-dot" aria-hidden="true"></span><span class="mailbox-who"><span>${who}</span></span><span class="mailbox-line">${act ? `<span class="mailbox-state is-waiting">Venter på dig</span><span class="mailbox-recipients">til ${who}</span>` : ""}<span class="mailbox-subject">${subject}</span><span class="mailbox-snippet"><span class="mailbox-dash"> – </span>${snippet}</span></span></span><span class="mailbox-actions">${act}</span><span class="mailbox-handler">${fig(A.cs, 26, act ? "Waiting" : "Idle", act ? "question" : "")}</span><time class="mailbox-time">${at}</time></li>`;

const MEMBERS = [["D", "#3f74d6", "Daniel (dig)", ["cs", "market", "books"]], ["M", "#e05d8e", "Maya", ["brand", "web", "product"]]];
const tile = (a) => `<div class="members-tile"><button type="button" class="members-agent" disabled><span class="members-pic">${fig(a, 72)}</span><span class="members-agent-name">${a.name}</span></button></div>`;

const CONCEPTS = [
  ["Kassen · kraft", "Brunt papir og rust", "#f3ece2", "#c9a27a", "#4f321d", "#b5583a"],
  ["Kassen · hvid", "Hvidt pap og mos", "#e9eee5", "#fbfaf6", "#3d5230", "#6f8a5b"],
  ["Kassen · nat", "Mørk blå og sand", "#1b2128", "#2c3a47", "#e6d8bd", "#d9c7a6"],
];
const art = ([, , bg, box, ink, cup]) => `<div class="wh-art" style="--bg:${bg};--box:${box};--ink:${ink};--cup:${cup}"><div class="wh-box"><i></i><b>Lerhave</b><small>Håndlavet keramik</small></div><span class="wh-cup"></span></div>`;

function wholeScene(root) {
  let st;
  const fresh = () => ({ view: "bank", prev: "bank", back: "sites", bankTab: "overview", market: null, mail: null, live: false, eye: false, concept: 0, menu: false, draft: "" });
  const qOf = () => $(".q", root);
  const later = (t, fn) => { if (quiet) fn(); else S.timers.push(setTimeout(fn, t * 1000)); };

  const thread = (k) => {
    const T = THREADS[k];
    const draft = k === "web" && st.draft;
    return `<div class="thread"><div class="thread-body"><div class="thread-conversation"><div class="messages is-bottom is-entering"><div class="messages-log"><div class="conversation-timestamp">${T.when}</div>${T.log.map(([w, x]) => w === "me" ? mineMsg(x) : agentMsg(x)).join("")}${k === "market" ? marketTail(st.market) : T.busy ? still(working(WHO[k], T.busy)) : ""}</div></div>${draft ? composer().replace('<div class="composer-input is-placeholder">Besked…</div>', `<div class="composer-input">${draft}</div>`) : composer()}</div></div></div>`;
  };
  const views = {
    bank: () => `<div class="page bank wh-bank"><div class="bank-tabs" role="tablist" aria-label="Bank">${[["overview", "Overblik"], ["in", "Penge ind"], ["out", "Penge ud"]].map(([t, n]) => `<button type="button" role="tab" class="bank-tab" aria-selected="${st.bankTab === t}" data-act="bank-tab" data-tab="${t}">${n}</button>`).join("")}</div><div class="bank-scroll"><div class="bank-column">${st.bankTab === "overview" ? bankOverview() : bankDetail(st.bankTab)}</div></div>${st.market ? "" : dock()}</div>`,
    mail: () => {
      const rest = MAILS.map(([w, s, n, t]) => mailLine(w, s, n, t)).join("");
      const cafe = st.mail ? mailLine(CAFE.who, CAFE.subject, st.mail === "sent" ? CAFE.draft : CAFE.asked, CAFE.at) : "";
      return `<div class="mailbox wh-mail"><div class="mailbox-frame">
  <div class="mailbox-side"><button type="button" class="mailbox-write" title="Skriv" tabindex="-1">${ic("edit")}<span class="mailbox-write-word">Skriv</span></button>
    <div class="mailbox-tabs" role="tablist" aria-label="Postkasse">${[["Indbakke", "inbox", true], ["Sendt", "sent"], ["Adresser", "at"]].map(([n, g, on]) => `<button type="button" role="tab" class="mailbox-tab" aria-selected="${!!on}" tabindex="-1"><span class="mailbox-tab-icon">${ic(g)}</span><span class="mailbox-tab-label">${n}</span>${on && !st.mail ? `<span class="mailbox-count" aria-label="1 venter">1</span>` : ""}</button>`).join("")}</div></div>
  <div class="mailbox-main"><header class="mailbox-bar"><label class="mailbox-search">${ic("search")}<input type="search" placeholder="Søg i posten" aria-label="Søg i posten" data-search></label></header>
    <div class="mailbox-scroll"><div class="mailbox-list">${st.mail ? "" : `<section><h2 class="mailbox-section is-waiting">Venter på dig</h2><ul class="mailbox-lines">${mailLine(CAFE.who, CAFE.subject, CAFE.draft, CAFE.at, `<button type="button" class="mailbox-text is-quiet" data-act="mail" data-send="no">Send ikke</button><button type="button" class="mailbox-text is-send" data-act="mail" data-send="sent">Send</button>`)}</ul></section>`}
      <section>${st.mail ? "" : `<h2 class="mailbox-section">Alt andet</h2>`}<ul class="mailbox-lines">${cafe}${rest}</ul></section><p class="mailbox-none" hidden>Ingen post passer.</p></div></div></div>
</div></div>`;
    },
    members: () => `<div class="members-page"><div class="members-rows">${MEMBERS.map(([ini, c, n, ks]) => `<div class="members-row" role="group" aria-label="${ks.length} agenter arbejder for ${n.startsWith("Daniel") ? "dig" : n}"><div class="members-who"><span class="person-avatar members-face" style="--person-color:${c}">${ini}</span><div class="members-who-text"><b>${n}</b></div></div><div class="members-crew">${ks.map((k) => tile(WHO[k])).join("")}</div></div>`).join("")}
      <div class="members-row is-everyone" role="group" aria-label="Co-Founderen arbejder for alle."><div class="members-who"><span class="members-faces" aria-hidden="true">${MEMBERS.map(([ini, c]) => avatar(ini, c)).join("")}</span><div class="members-who-text"><b>Alle</b></div></div><div class="members-crew">${tile(A.co)}</div></div></div></div>`,
    board: () => {
      const c = CONCEPTS[st.concept];
      return `<div class="concepts${st.menu ? " is-menu-open" : ""}"><nav class="concepts-side" aria-label="Koncepter"><div class="concepts-top"><a class="concepts-back" role="button" tabindex="0" data-act="concepts-back" title="Tilbage til Lerhave">${ic("back")}<span class="concepts-back-name">Lerhave</span></a><span class="concepts-current">${c[0]}</span><button type="button" class="concepts-button concepts-menu" data-act="concepts-menu" aria-label="Koncepter" aria-expanded="${st.menu}">${ic("more")}</button></div>
  <div class="concepts-panel"><h2 class="concepts-heading">Koncepter</h2><nav aria-label="Koncepter"><ul class="concepts-list">${CONCEPTS.map((k, i) => `<li><a class="concepts-item" role="button" tabindex="0" data-act="concept" data-i="${i}"${i === st.concept ? ' aria-current="page"' : ""}><span class="concepts-thumb" aria-hidden="true">${art(k)}</span><span class="concepts-item-copy"><strong>${k[0]}</strong><small>${k[1]}</small><small>Lavet af Visuel identitet</small></span></a></li>`).join("")}</ul></nav></div></nav>
  <div class="concepts-stage">${art(c)}</div></div>`;
    },
    sites: () => `<div class="page sites-page"><div class="sites"><div class="sites-scroll"><div class="sites-column"><div class="sites-head"><h1>Hjemmesider</h1><p>Del en hjemmeside med dens link og adgangskode.</p></div>
  <div class="site-rows"><div class="site-row is-new" style="--i:0">${E("globe", 28).replace('class="interface-emblem"', 'class="interface-emblem site-emblem"')}<div class="site-head"><span class="site-name">Lerhave</span><span class="site-state is-live" title="Udgivet i går af Webdesign"><span class="site-dot" aria-hidden="true"></span>Live</span></div><button type="button" class="site-more" tabindex="-1" aria-label="Flere muligheder for Lerhave">${ic("more")}</button>
    <div class="site-share"><div class="site-pill site-link"><button type="button" class="site-pill-main site-link-copy" title="Kopiér linket" data-act="copy"><span class="site-pill-lead">${ic("link")}${ic("copy")}${ic("check")}</span><span class="site-pill-text">lerhave.qorpera.com</span></button><button type="button" class="site-pill-icon site-link-open" title="Åbn hjemmesiden" aria-label="Åbn hjemmesiden" data-act="open-site">${ic("external")}</button></div>
    <div class="site-pill site-secret"><button type="button" class="site-pill-main site-secret-copy${st.eye ? " is-shown" : ""}" tabindex="-1"><span class="site-pill-lead">${ic("key")}${ic("copy")}${ic("check")}</span><span class="site-pill-text site-secret-text">${st.eye ? "ler4-kop7-nat2" : "••••••••••••"}</span></button><button type="button" class="site-pill-icon site-eye" title="${st.eye ? "Skjul adgangskode" : "Vis adgangskode"}" aria-label="${st.eye ? "Skjul adgangskode" : "Vis adgangskode"}" data-act="eye">${ic(st.eye ? "hide" : "show")}</button></div></div></div></div>
  </div></div></div></div>`,
    news: () => {
      const now = st.live;
      return `<section class="page whats-new-page"><header class="sites-page-heading">${E("spark", 40)}<div><h1>Nyheder</h1></div></header><div class="whats-new"><section class="whats-new-site" aria-label="Lerhave"><h2>Lerhave</h2>
  <div class="whats-new-live"><div class="site-row is-whats-new">${E("globe", 28).replace('class="interface-emblem"', 'class="interface-emblem site-emblem"')}<div class="site-head"><strong class="site-name">Live nu</strong><span class="site-meta">${now ? `Version 4 · siden ${now} · Daniel sagde ja` : "Version 3 · siden i går · Daniel sagde ja"}</span><span class="site-meta">Adgangskoden står under Hjemmesider.</span></div><div class="site-actions"><button type="button" class="site-button" data-act="open-site">${ic("external")}Åbn hjemmesiden</button></div></div></div>
  ${now ? `<p class="service-outcome is-ok" role="status">Version 4 er live.</p><p class="whats-new-empty">Intet nyt er klar.</p>` : `<h3>2 ændringer er klar</h3><div class="whats-new-changes">${["Nat ligger i butikken", "Nat står på forsiden"].map((l) => `<article class="whats-new-change is-plain"><p class="whats-new-line">${l}</p></article>`).join("")}</div>
  <div class="whats-new-actions"><button type="button" class="btn btn-primary" data-act="live">Sæt live</button><button type="button" class="btn" data-act="not-yet">Ikke endnu</button></div>`}</section></div></section>`;
    },
    site: () => `<div class="wh-browse"><div class="wh-browse-bar"><button type="button" class="icon-button" data-act="close-site" aria-label="Tilbage" title="Tilbage">${ic("back")}</button><span>Lerhave · live</span></div><div class="wh-browse-page">${SITE_BLOCKS.replaceAll('class="lh-b ', 'class="lh-b in ').replace('class="lh-browser"', 'class="lh-browser is-live"')}</div></div>`,
  };
  for (const k of Object.keys(THREADS)) views[k] = () => thread(k);

  const selBox = (scroll) => {
    const el = $(":is(.rail-row, .cofounder-home).active", scroll);
    if (!el?.offsetParent) return null;
    const z = zoomOf(qOf()), f = scroll.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { el, left: (r.left - f.left) / z, top: (r.top - f.top) / z + scroll.scrollTop, width: r.width / z, height: r.height / z, radius: getComputedStyle(el).borderRadius };
  };
  const glide = (scroll, from) => {
    $(".rail-selection-ghost", scroll)?.remove();
    $$(".selection-arriving", scroll).forEach((e) => e.classList.remove("selection-arriving"));
    const to = selBox(scroll);
    if (!from || !to || quiet) return;
    const ghost = document.createElement("div");
    ghost.className = "rail-selection-ghost";
    ghost.setAttribute("aria-hidden", "true");
    scroll.append(ghost);
    to.el.classList.add("selection-arriving");
    const box = (b) => ({ left: `${b.left}px`, top: `${b.top}px`, width: `${b.width}px`, height: `${b.height}px`, borderRadius: b.radius });
    const run = ghost.animate([box(from), box(to)], { duration: Math.min(460, 300 + Math.hypot(to.top - from.top, to.left - from.left) * 0.25), easing: getComputedStyle(qOf()).getPropertyValue("--ease-spring").trim() || "ease-out", fill: "both" });
    const done = () => { ghost.remove(); to.el.classList.remove("selection-arriving"); };
    run.finished.then(done, done);
  };

  const draw = (view, main) => { main.innerHTML = views[view](); mountFigures(main); };
  function open(view) {
    const q = qOf(), main = $("[data-wh-main]", q), frame = $(".frame", q), scroll = $(".rail-scroll", q);
    if (!main || (st.view === view && view !== "board")) return;
    const from = scroll && selBox(scroll);
    if (view === "board" && st.view !== "board") st.prev = st.view;
    if (view === "site") st.back = st.view;
    if (view !== "board") st.menu = false;
    st.view = view;
    const lit = view === "site" ? st.back : view;
    for (const el of $$("[data-view]", q)) {
      const on = el.dataset.view === lit;
      el.classList.toggle("active", on);
      if (on) el.setAttribute("aria-current", "page"); else el.removeAttribute("aria-current");
    }
    frame.classList.toggle("has-concepts", view === "board");
    draw(view, main);
    if (scroll) glide(scroll, from);
  }
  const redraw = () => draw(st.view, $("[data-wh-main]", qOf()));

  const marketBusy = () => {
    const q = qOf();
    for (const el of $$('[data-view="market"]', q)) {
      const small = $(".rail-row-copy small", el);
      if (small) { small.className = ""; small.innerHTML = wave("Arbejder"); if (!$(".rail-row-status", el)) $(".rail-row-stand", el).insertAdjacentHTML("beforeend", `<span class="rail-row-status"></span>`); }
      const dot = $("i", el);
      if (dot) dot.className = "is-working";
      figureOf($(".x-fg", el))?.set("Working");
    }
  };
  function answer(said, skip, from) {
    if (st.market) return;
    const m = st.market = { said, skip, replied: skip };
    marketBusy();
    const q = qOf(), dk = from?.closest(".question-dock");
    if (dk) {
      dk.classList.add("is-answered");
      $(".question-dock-title", dk).textContent = skip ? "Sprunget over" : "Sendt til Marked";
      if (!skip) $(".question-dock-copy", dk).insertAdjacentHTML("beforeend", `<small class="question-dock-note">Marked er i gang</small>`);
      $(".question-dock-card", dk).innerHTML = decided(m);
      if (!skip) dk.insertAdjacentHTML("beforeend", `<span class="question-dock-burst" aria-hidden="true">${I("check")}</span>`);
      figureOf($(".question-dock-head .x-fg", dk))?.set(skip ? "Idle" : "Done");
      if (!skip) figureOf($(".question-dock-head .x-fg", dk))?.play("hooray");
      later(2.2, () => { dk.classList.add("is-flying"); later(0.26, () => dk.remove()); });
    } else {
      $(".question-dock", q)?.remove();
      const card = from?.closest(".interaction-card");
      if (card) {
        const t = document.createElement("template");
        t.innerHTML = decided(m) + (skip ? "" : still(working(A.market)));
        card.replaceWith(...t.content.children);
        mountFigures($(".messages-log", q));
      }
    }
    if (!skip) later(1.6, () => {
      m.replied = true;
      if (st.view !== "market") return;
      const log = $(".messages-log", qOf());
      $(".thread-activity", log)?.remove();
      arrive(push(qOf(), agentMsg([marketReply(m.said)])));
    });
  }
  const badge = (v) => { for (const b of $$(`[data-badge="${v}"]`, qOf())) b.remove(); };
  const acts = {
    "apps": (el) => {
      const d = $(".rail .rail-apps-drawer", qOf()), on = !d.classList.contains("is-open");
      d.classList.toggle("is-open", on); el.classList.toggle("is-open", on); el.setAttribute("aria-expanded", String(on)); d.inert = !on;
    },
    "dock-open": (el) => { const dk = el.closest(".question-dock"); dk.classList.remove("is-folded"); dk.innerHTML = dockOpen(); mountFigures(dk); $(".interaction-options .btn", dk)?.focus({ preventScroll: true }); },
    "dock-fold": (el) => { const dk = el.closest(".question-dock"); dk.classList.add("is-folded"); dk.innerHTML = dockPill(); mountFigures(dk); $(".question-dock-pill", dk).focus({ preventScroll: true }); },
    "answer": (el) => answer(el.dataset.value, false, el),
    "own": (el) => { const v = $("[data-own]", el.parentElement).value.trim(); if (v) answer(v, false, el); },
    "skip": (el) => answer("", true, el),
    "bank-tab": (el) => { st.bankTab = el.dataset.tab; redraw(); $(`.bank-tab[data-tab="${st.bankTab}"]`, qOf())?.focus({ preventScroll: true }); },
    "mail": (el) => {
      const r = el.closest(".mailbox-row");
      r.classList.add("is-leaving");
      $$("button", r).forEach((b) => { b.disabled = true; });
      badge("mail");
      later(0.55, () => { st.mail = el.dataset.send; if (st.view === "mail") redraw(); });
    },
    "concept": (el) => { st.concept = Number(el.dataset.i); st.menu = false; redraw(); $(`.concepts-item[data-i="${st.concept}"]`, qOf())?.focus({ preventScroll: true }); },
    "concepts-menu": () => { st.menu = !st.menu; $(".concepts", qOf()).classList.toggle("is-menu-open", st.menu); $(".concepts-menu", qOf()).setAttribute("aria-expanded", String(st.menu)); },
    "concepts-back": () => open(st.prev || "bank"),
    "copy": (el) => { try { navigator.clipboard?.writeText("https://lerhave.qorpera.com").catch(() => {}); } catch {} el.classList.add("is-copied"); later(1.6, () => el.classList.remove("is-copied")); },
    "eye": () => { st.eye = !st.eye; redraw(); $(".site-eye", qOf())?.focus({ preventScroll: true }); },
    "open-site": () => open("site"),
    "close-site": () => open(st.back || "sites"),
    "live": () => { st.live = new Date().toLocaleTimeString("da-DK", { hour: "2-digit", minute: "2-digit" }); badge("news"); redraw(); },
    "not-yet": () => { st.draft = "Ikke endnu: "; open("web"); },
  };

  const S = scene(root, {
    w: 1280, h: 666, narrow: { w: 400, h: 820 },
    draw: (layout) => {
      st = fresh();
      const strip = `<div class="wh-top"><div class="story-strip is-team">${asButton(`<a class="strip-m">${fig(A.co, 40)}<b>Co-Founder</b></a>`, "strip-m", "co")}${COMPANY.flatMap(([, rows]) => rows).map(([k, , o]) => asButton(`<a class="strip-m${o?.cls ? " " + o.cls : ""}">${fig(WHO[k], 40, o?.act || "Idle", o?.ask || "")}<b>${WHO[k].name}</b><i class="${o?.tone === "waiting" ? "is-waiting" : o?.working ? "is-working" : ""}"></i></a>`, "strip-m", k)).join("")}</div>${drawer(" wh-apps")}</div>`;
      const side = rail(COMPANY.map(([t, rows]) => section(t, rows.map(([k, l, o]) => wrow(k, l, o)).join(""))).join(""), { drawerOn: true, coActive: false })
        .replace('<a class="cofounder-home', '<a role="button" tabindex="0" data-view="co" class="cofounder-home')
        .replace('class="rail-apps icon-button is-open" tabindex="-1"', 'class="rail-apps icon-button is-open" aria-label="Apps" aria-expanded="true" data-act="apps"');
      const first = views.bank().replace("wh-bank", "wh-bank is-waiting");
      return layout === "wide"
        ? `<div class="story-cam"><div class="frame is-whole"><div class="body">${side}<div class="main" data-wh-main>${first}</div></div></div></div>`
        : `<div class="story-cam"><div class="frame is-whole is-narrow-whole">${strip}<div class="main" data-wh-main>${first}</div></div></div>`;
    },
    play: (at, q) => {
      const cam = $(".story-cam", q), focus = $(".is-focus", q);
      const dk = $(".question-dock", q);
      if (dk) dk.style.visibility = "hidden";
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
      at(flat ? 2.3 : 3.4, () => { $(".wh-bank", q)?.classList.remove("is-waiting"); });
      at(flat ? 3.4 : 4.2, () => { const d = $(".question-dock", q); if (d) { d.style.visibility = ""; d.classList.add("is-arriving"); } });
      at(flat ? 3.9 : 4.7, () => { q.classList.add("wh-ready"); $(".question-dock", q)?.classList.remove("is-arriving"); });
    },
  });
  const reset = S.reset;
  S.reset = () => { if (S.touched && S.touched === S.layout) return; S.touched = null; reset(); };

  const ready = () => qOf()?.classList.contains("wh-ready");
  root.addEventListener("click", (e) => {
    const q = qOf();
    if (!ready() || !q.contains(e.target)) return;
    const go = e.target.closest("[data-view]"), act = e.target.closest("[data-act]");
    if (go) { e.preventDefault(); S.touched = S.layout; open(go.dataset.view); return; }
    if (act && !act.disabled && acts[act.dataset.act]) { e.preventDefault(); S.touched = S.layout; acts[act.dataset.act](act, e); }
  });
  root.addEventListener("keydown", (e) => {
    if (!ready()) return;
    if (e.key === "Enter" && e.target.matches?.("[data-own]")) { e.preventDefault(); const v = e.target.value.trim(); if (v) { S.touched = S.layout; answer(v, false, e.target); } return; }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches?.('[role="button"]:not(button)')) { e.preventDefault(); e.target.click(); }
  });
  root.addEventListener("input", (e) => {
    if (!ready()) return;
    S.touched = S.layout;
    if (e.target.matches("[data-own]")) e.target.parentElement.querySelector(".interaction-send").disabled = !e.target.value.trim();
    if (e.target.matches("[data-search]")) {
      const v = e.target.value.trim().toLowerCase(), list = e.target.closest(".mailbox").querySelector(".mailbox-list");
      let shown = 0;
      for (const r of $$(".mailbox-row", list)) { const on = !v || r.dataset.find.includes(v); r.hidden = !on; shown += on; }
      for (const sec of $$("section", list)) sec.hidden = !$$(".mailbox-row:not([hidden])", sec).length;
      $(".mailbox-none", list).hidden = shown > 0;
    }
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
  <nav class="lh-b lh-nav"><b>Lerhave</b><span>Kopper</span><span>Skåle</span><span>Værkstedet</span><span class="lh-cart">Kurv (0)</span></nav>
  <div class="lh-b lh-hero"><img src="/lerhave/vaerksted.webp" alt="To kopper fra Lerhave på et stenbord" decoding="async"><div class="lh-b lh-copy"><h4>Kopper, drejet i hånden.</h4><p>Fra vores værksted på Nørrebro. Hver kop er lidt forskellig.</p><span class="lh-btn">Se kopperne</span></div></div>
  <div class="lh-b lh-shelf"><h5>Kopper</h5><span>Fire glasurer</span></div>
  <div class="lh-grid">${[["rust", "Rust", "329 kr."], ["sand", "Sand", "329 kr."], ["mos", "Mos", "349 kr."], ["nat", "Nat", "349 kr."]].map(([f, n, p]) => `<div class="lh-b lh-item"><div class="lh-tile"><img src="/lerhave/kop-${f}.webp" alt="Kop i glasuren ${n}" decoding="async"></div><div class="lh-meta"><b>${n}</b><small>${p}</small></div></div>`).join("")}</div>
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

const KINDS2 = [["shop", "Webshop", "webshop"], ["cup", "Café", "cafe"], ["brush", "Håndværk", "handvaerk"], ["code", "App", "app"]];
function startScene(root) {
  live(root, {
    keep: true,
    draw: () => `<div class="q start-q" data-w="460"><div class="start-ask"><span class="hero-crown start-crown">${fig(A.co, 150)}</span><form class="hero-box" action="https://app.qorpera.com"><label class="visually-hidden" for="idea2">Din idé</label><textarea id="idea2" class="hero-idea" name="idea" rows="2" maxlength="1000" placeholder="Hvad er din idé?"></textarea><div class="hero-row"><input type="hidden" name="kind" disabled><button type="submit" class="hero-invite"><span class="hero-invite-face" aria-hidden="true">${avatar("D", "#3f74d6")}</span>Inviter venner</button><button class="hero-go" type="submit" aria-label="Start din virksomhed">${I("arrow_up")}</button></div></form></div><div class="hero-kinds" role="group" aria-label="Slags virksomhed">${KINDS2.map(([i, n, id]) => `<button type="button" class="hero-kind" data-kind="${id}" aria-pressed="false">${I(i)}${n}</button>`).join("")}</div></div>`,
    play: (at, root) => {
      const q = $(".q", root), ta = $(".hero-idea", q), go = $(".hero-go", q), crown = figureOf($(".start-crown .x-fg", q));
      q.classList.add("is-in");
      const text = "Håndlavet keramik fra vores eget værksted";
      const kind = $("[name=kind]", q), chips = $$(".hero-kind", q);
      let touched = document.activeElement === ta || ta.value !== "";
      const isExample = () => !touched && document.activeElement !== ta && text.startsWith(ta.value);
      const choose = (chosen) => {
        for (const chip of chips) chip.setAttribute("aria-pressed", String(chip === chosen));
        kind.disabled = !chosen;
        kind.value = chosen ? chosen.dataset.kind : "";
      };
      const own = () => {
        touched = true;
        go.classList.remove("is-hover");
        choose();
      };
      const clearExample = () => {
        if (touched) return;
        ta.value = "";
        own();
      };
      ta.addEventListener("focus", clearExample);
      ta.addEventListener("input", () => { if (!touched) own(); });
      $(".hero-box", q).addEventListener("submit", () => { if (isExample() && ta.value) ta.value = text; });
      for (const chip of chips) chip.addEventListener("click", () => {
        const on = touched && chip.getAttribute("aria-pressed") === "true";
        clearExample();
        choose(on ? undefined : chip);
      });
      at(1.4, () => { if (isExample()) choose(chips[0]); });
      [...text].forEach((_, i) => at(1.9 + i * 0.045, () => { if (isExample()) ta.value = text.slice(0, i + 1); }));
      at(1.9 + text.length * 0.045 + 0.3, () => { if (isExample()) { go.classList.add("is-hover"); crown?.play("hooray"); } });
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
