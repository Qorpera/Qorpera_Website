/* Screen one: the composer and the kinds of business.
   The composer grows like the web client's (conversation.ts #autosize): a
   one-line pill until the text wraps or a file is attached, then a taller box
   with the buttons underneath, up to five lines. The app link carries the idea
   and the kind; the app does not read them yet.
   Attachments (button, drag and drop, paste) are built but switched off with
   data-attach="off" on the box until the web client can take an upload hand-off:
   until then they would be dropped silently (Jonas, 2026-10-04). */
(() => {
  const $ = (id) => document.getElementById(id);
  const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const comp = $("comp"), idea = $("idea"), go = $("go"), fileIn = $("file"), files = $("files"), types = $("types");
  const attachOn = comp.dataset.attach === "on";

  /* the kinds of business, each with a short example said the way anyone would say it */
  const TYPES = [
    { id: "webshop", name: "Webshop", ex: "En webshop med keramik", icon: '<path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>' },
    { id: "marketing", name: "Marketingbureau", ex: "Et marketingbureau", icon: '<path d="M4 10v4h3l6 4V6L7 10z"/><path d="M17 9.5a3.5 3.5 0 0 1 0 5"/>' },
    { id: "cafe", name: "Café og restaurant", ex: "En café med takeaway", icon: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M9 3.5v2M12 3.5v2"/>' },
    { id: "radgivning", name: "Rådgivning", ex: "Bæredygtig rådgivning", icon: '<rect x="4" y="8" width="16" height="11" rx="2"/><path d="M9 8V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2M4 13h16"/>' },
    { id: "handvaerk", name: "Håndværk", ex: "Et malerfirma i Aarhus", icon: '<path d="M14.5 5.5l4 4-2 2-4-4z"/><path d="M12.5 7.5L5 15l4 4 7.5-7.5"/>' },
    { id: "app", name: "App eller software", ex: "En app til hundepassere", icon: '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4"/>' },
  ];
  let picked = null;

  /* "kind", not "type": the web client strips a type parameter after a sign-in callback (auth.ts) */
  const sync = () => {
    const q = new URLSearchParams();
    if (idea.value.trim()) q.set("ide", idea.value.trim());
    if (picked) q.set("kind", picked.id);
    go.href = "https://app.qorpera.com/" + (q.toString() ? "?" + q : "");
  };
  /* measure in the compact layout first, as the app does: expanding widens the field */
  const autosize = () => {
    const hasFiles = files.childElementCount > 0;
    comp.classList.toggle("is-expanded", hasFiles);
    idea.style.height = "auto";
    const field = getComputedStyle(idea);
    const oneLine = Math.ceil(Number.parseFloat(field.minHeight) || 0);
    const tallest = Number.parseFloat(field.maxHeight) || Number.POSITIVE_INFINITY;
    comp.classList.toggle("is-expanded", hasFiles || (idea.value.length > 0 && idea.scrollHeight > oneLine));
    idea.style.height = `${Math.min(idea.scrollHeight, tallest)}px`;
    idea.style.overflowY = idea.scrollHeight > tallest ? "auto" : "hidden";
  };
  idea.addEventListener("input", () => { autosize(); sync(); });
  addEventListener("resize", autosize);
  /* Enter starts, Shift+Enter makes a new line (as in the app); never while an input method is composing */
  idea.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); go.click(); }
  });

  /* the placeholder writes out example ideas until someone picks a kind or types; one timer only */
  const IDEAS = TYPES.map((t) => t.ex);
  let ii = 0, ci = IDEAS[0].length, del = true, timer = 0;
  const later = (ms) => { clearTimeout(timer); timer = setTimeout(cycle, ms); };
  function cycle() {
    if (picked) return;
    if (document.hidden || document.activeElement === idea || idea.value) return later(1200);
    const s = IDEAS[ii];
    if (!del) { ci++; idea.placeholder = s.slice(0, ci); if (ci >= s.length) { del = true; return later(2200); } }
    else { ci -= 2; idea.placeholder = s.slice(0, Math.max(0, ci)); if (ci <= 0) { del = false; ii = (ii + 1) % IDEAS.length; } }
    later(del ? 16 : 44);
  }
  if (!quiet) later(3000);

  /* ------------------------------------------------ kinds of business */
  TYPES.forEach((t) => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-pressed", "false");
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${t.icon}</svg>`;
    b.append(document.createTextNode(t.name));
    b.addEventListener("click", () => {
      const on = picked !== t;
      picked = on ? t : null;
      types.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b && on)));
      clearTimeout(timer);
      idea.placeholder = on ? t.ex : IDEAS[0];
      if (!on && !quiet) { ii = 0; ci = IDEAS[0].length; del = true; later(1500); }
      sync(); idea.focus();
    });
    types.append(b);
  });

  /* ------------------------------------------------ attachments (off until the app takes them) */
  /* a dropped file must never replace the page: everywhere while attachments are off, outside the box while on */
  const carriesFiles = (e) => [...(e.dataTransfer?.types || [])].includes("Files");
  ["dragover", "drop"].forEach((ev) => addEventListener(ev, (e) => {
    if (carriesFiles(e) && (!attachOn || !comp.contains(e.target))) { e.preventDefault(); e.dataTransfer.dropEffect = "none"; }
  }));
  if (!attachOn) return;
  const ICON_DOC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg>';
  const size = (n) => (n > 1e6 ? `${(n / 1e6).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(n / 1e3))} kB`);
  const list = [];
  const render = () => {
    files.replaceChildren();
    list.forEach((f, i) => {
      const chip = document.createElement("div");
      chip.className = f.type.startsWith("image/") ? "file img" : "file";
      if (f.type.startsWith("image/")) {
        const im = document.createElement("img"); im.alt = f.name; im.src = f._url || (f._url = URL.createObjectURL(f)); chip.append(im);
      } else {
        chip.insertAdjacentHTML("beforeend", ICON_DOC);
        const t = document.createElement("span"); const b = document.createElement("b"); b.textContent = f.name;
        const s = document.createElement("small"); s.textContent = size(f.size); t.append(b, s); chip.append(t);
      }
      const x = document.createElement("button"); x.type = "button"; x.className = "x"; x.setAttribute("aria-label", `Fjern ${f.name}`); x.textContent = "×";
      x.addEventListener("click", () => { if (f._url) URL.revokeObjectURL(f._url); list.splice(i, 1); render(); });
      chip.append(x); files.append(chip);
    });
    comp.classList.toggle("has-files", list.length > 0);
    autosize();
  };
  const addFiles = (fl) => { [...fl].slice(0, 10 - list.length).forEach((f) => list.push(f)); render(); idea.focus(); };
  fileIn.addEventListener("change", () => { addFiles(fileIn.files); fileIn.value = ""; });
  ["dragenter", "dragover"].forEach((ev) => comp.addEventListener(ev, (e) => { if (carriesFiles(e)) { e.preventDefault(); comp.classList.add("drop"); } }));
  comp.addEventListener("dragleave", () => comp.classList.remove("drop"));
  comp.addEventListener("drop", (e) => { comp.classList.remove("drop"); if (e.dataTransfer?.files?.length) { e.preventDefault(); addFiles(e.dataTransfer.files); } });
  idea.addEventListener("paste", (e) => { const fl = e.clipboardData?.files; if (fl && fl.length) { e.preventDefault(); addFiles(fl); } });
})();

/* The product film: one evening, one night, one morning in a replica of the
   web client, told as a company being built. It plays when it scrolls into
   view, loops while it is on screen and resets when it leaves; the three beat
   labels under it replay it from their beat. Reduced motion shows the last frame. */
(() => {
  const $ = (id) => document.getElementById(id);
  const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

  /* ------------------------------------------------ stage: fixed design, scaled to the column */
  const film = $("film"), fit = $("fit"), stage = $("stage");
  const SIZE = { full: [1000, 600], compact: [440, 640] };
  const layout = () => {
    const w = fit.clientWidth, mode = w < 700 ? "compact" : "full";
    fit.classList.toggle("compact", mode === "compact");
    const [dw, dh] = SIZE[mode];
    fit._k = w / dw;
    stage.style.transform = `scale(${fit._k})`;
    fit.style.height = `${dh * fit._k}px`;
  };
  addEventListener("resize", layout);
  layout();

  const msgs = $("msgs"), hires = $("hires"), cf = $("cf"), room = $("room"), cmp = $("cmp"), send = $("send");
  const pc = $("pc"), work = $("work"), screen = $("screen"), cur = $("cur");
  const lis = [...document.querySelectorAll(".beats li")];

  const TEAM = [
    { id: "bo", n: "Bo", img: "cast/rocket.png" },
    { id: "freja", n: "Freja", img: "cast/heart.png" },
    { id: "dagny", n: "Dagny", img: "cast/planet.png" },
    { id: "astrid", n: "Astrid", img: "cast/acorn.png" },
  ];
  const BY = Object.fromEntries(TEAM.map((a) => [a.id, a]));
  const hire = {};
  TEAM.forEach((a) => {
    const r = el("div", "hire");
    r.innerHTML = `<span class="ava"><img src="/${a.img}" alt=""></span><div><b>${a.n}</b><small><span class="wave"><i></i><i></i><i></i></span><span class="st">Arbejder</span><span class="dots"><i></i><i></i><i></i></span></small></div>`;
    hires.append(r); hire[a.id] = r;
  });

  /* each agent's computer, as the live wall drew them */
  const pot = (kind, c) => `<i class="pot ${kind}" style="--pc:${c}"></i>`;
  const SCREENS = {
    bo: `<div class="chrome"><i></i><i></i><i></i><span>lerhave.dk/kurv</span></div><div class="body cart">
      <div class="line item">${pot("bowl", "#E8C9B5")}<span>Skål</span><b>249 kr</b></div>
      <div class="line item">${pot("cup", "#D8D2E8")}<span>Kop</span><b>149 kr</b></div>
      <div class="sum item"><span>I alt</span><b>398 kr</b></div>
      <div class="pay item">Betal med MobilePay</div>
      <div class="pass item">✓ Betalingen virker</div></div>`,
    freja: `<div class="chrome"><i></i><i></i><i></i><span>lerhave.dk/butik</span></div><div class="body"><div class="grid6">
      ${[["bowl", "#E8C9B5"], ["vase", "#C9D8D3"], ["cup", "#D8D2E8"], ["vase", "#EAD9B8"], ["bowl", "#BFD3E0"], ["cup", "#E6C3C3"]].map(([k, c]) => `<div class="prod item">${pot(k, c)}<span class="lbl"></span></div>`).join("")}
      </div></div>`,
    dagny: `<div class="chrome"><i></i><i></i><i></i><span>Priser og moms</span></div><div class="body"><table class="tbl"><thead><tr><th>VARE</th><th>KR</th><th>MOMS</th></tr></thead><tbody>
      ${[["Skål", 249], ["Vase", 499], ["Kop", 149], ["Tallerken", 299], ["Kande", 899]].map(([v, kr]) => `<tr class="item"><td>${v}</td><td>${kr}</td><td>25 %</td></tr>`).join("")}
      </tbody></table></div>`,
    astrid: `<div class="chrome"><i></i><i></i><i></i><span>Support-indbakke</span></div><div class="body">
      ${[["A", "Anna", "Sender I til Norge?"], ["M", "Mads", "Er glasuren fødevaregodkendt?"], ["S", "Sara", "Kan I gavepakke?"], ["J", "Jonas", "Hvornår er kanderne på lager?"]].map(([i, n, q]) => `<div class="mail item"><span class="av2">${i}</span><div><b>${n}</b><span>${q}</span></div><span class="chk"><svg width="11" height="11" viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>`).join("")}
      </div>`,
  };
  SCREENS.shop = `<div class="chrome"><i></i><i></i><i></i><span>lerhave.dk</span></div><div class="body live">
      <div class="shopnav item"><b>Lerhave</b><span>Butik</span><span>Om os</span><span class="n">Kurv · 2</span></div>
      <h5 class="item">Håndlavet i Danmark.</h5>
      <div class="grid3">${[["bowl", "#C8745A", "Skål", 249], ["vase", "#7E9C8F", "Vase", 499], ["cup", "#5B6B9A", "Kop", 149]].map(([k, c, n, kr]) => `<div class="prod item">${pot(k, c)}<small>${n}</small><b>${kr} kr</b></div>`).join("")}</div>
      <div class="orders"><div class="order" id="order2"><span>Ny ordre</span><b>Vase · 499 kr</b></div><div class="order" id="order1"><span>Ny ordre</span><b>Skål · 249 kr</b></div></div></div>`;
  const scr = {};
  Object.entries(SCREENS).forEach(([id, html]) => { const s = el("div", "scr"); s.innerHTML = html; screen.append(s); scr[id] = s; });

  /* ------------------------------------------------ timeline machinery */
  let timers = [], jobs = [];
  const later = (ms, fn) => { timers.push(setTimeout(fn, ms)); };
  const ease = (p) => (p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
  const lerp = (a, b, p) => a + (b - a) * p;
  const tween = (ms, fn, fast) => {
    if (fast) return fn(1);
    const job = { dead: false }; jobs.push(job);
    const t0 = performance.now();
    const tick = (now) => { if (job.dead) return; const p = Math.min(1, (now - t0) / ms); fn(ease(p)); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  const stop = () => { timers.forEach(clearTimeout); timers = []; jobs.forEach((j) => { j.dead = true; }); jobs = []; };

  /* ------------------------------------------------ pieces of state */
  const SUN = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5" fill="#F5B83D"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" stroke="#F5B83D" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const MOON = `<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="#FFD36B"/></svg>`;
  const setSky = (s) => { film.dataset.sky = s; };
  const setIcon = (moon) => { $("clk-ic").innerHTML = moon ? MOON : SUN; };
  const setClock = (m) => {
    const mm = Math.round(m) % 1440;
    $("clk").textContent = `${String(Math.floor(mm / 60)).padStart(2, "0")}.${String(mm % 60).padStart(2, "0")}`;
    $("clk-day").textContent = m >= 1440 ? "Lørdag" : "Fredag";
    film.classList.toggle("asleep", m >= 23 * 60);
  };
  const setBeat = (i, dur, fast) => lis.forEach((li, j) => {
    const bar = li.querySelector("i");
    li.classList.toggle("on", j === i);
    if (j === i) li.querySelector("button").setAttribute("aria-current", "step"); else li.querySelector("button").removeAttribute("aria-current");
    bar.style.setProperty("--d", "0s");
    bar.style.setProperty("--p", j < i || (j === i && fast) ? 1 : 0);
    if (j === i && !fast) { void bar.offsetWidth; bar.style.setProperty("--d", `${dur}ms`); bar.style.setProperty("--p", 1); }
  });
  const setHeader = (which) => {
    const ico = $("tb-ico");
    ico.className = which === "room" ? "ico grp" : "ico";
    ico.innerHTML = which === "room"
      ? ["avatars/crown.png", ...TEAM.map((a) => a.img)].map((s) => `<img src="/${s}" alt="">`).join("")
      : `<img src="/avatars/crown.png" alt="">`;
    $("tb-name").textContent = which === "room" ? "Shop-lancering" : "Co-Founder";
  };
  const add = (node, fast) => { if (!fast) node.classList.add("pop"); msgs.append(node); while (msgs.children.length > 9) msgs.firstChild.remove(); };
  const bubble = (who, text) => el("div", `b ${who}`, text);
  const when = (text) => el("span", "when", text);
  const typing = () => { const t = el("div", "typing"); t.innerHTML = `<span class="dots"><i></i><i></i><i></i></span>`; return t; };
  const say = (id, text, fast) => {
    const g = el("div", "gm"); const im = el("img"); im.src = `/${BY[id].img}`; im.alt = "";
    const col = el("div"); col.append(el("small", null, BY[id].n), bubble("ag", text));
    g.append(im, col); add(g, fast);
    if (!fast) { hire[id].classList.add("writing"); later(1100, () => hire[id].classList.remove("writing")); }
  };
  const typeInto = (text, per, fast) => {
    cmp.classList.add("typed");
    if (fast) { cmp.textContent = text; return; }
    let i = 0; const step = () => { cmp.textContent = text.slice(0, ++i); if (i < text.length) later(per, step); }; step();
  };
  const openPc = (open) => { pc.classList.toggle("open", open); work.classList.toggle("pc-open", open); };
  const showScreen = (id) => {
    Object.entries(scr).forEach(([k, s]) => s.classList.toggle("on", k === id));
    $("pc-ava").src = id === "shop" ? "/avatars/crown.png" : `/${BY[id].img}`;
    $("pc-name").textContent = id === "shop" ? "Din webshop er åben" : `${BY[id].n} · Computer`;
  };
  const reveal = (id, fast) => {
    const items = [...scr[id].querySelectorAll(".ln, .item")];
    items.forEach((it, i) => (fast ? it.classList.add("in") : later(i * 190, () => it.classList.add("in"))));
    if (id === "astrid") scr.astrid.querySelectorAll(".mail").forEach((m, i) => (fast ? m.classList.add("ok") : later(450 + i * 300, () => m.classList.add("ok"))));
  };
  let card = null;
  const approval = () => {
    card = el("div", "ok-card");
    card.innerHTML = `<div class="top"><svg width="13" height="13" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.3" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 7.2v4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="8" cy="5" r=".9" fill="currentColor"/></svg>Godkendelse<span class="badge">Afventer beslutning</span></div>
      <h4>Åbn webshoppen</h4>
      <div class="shop"><div class="bar2">lerhave.dk</div><div class="hero2"><b>Håndlavet i Danmark.</b><span class="pots">${pot("bowl", "#E8C9B5")}${pot("vase", "#C9D8D3")}${pot("cup", "#D8D2E8")}</span></div></div>
      <div class="spend"><span>Lanceringskampagne · 7 dage</span><strong>5.000 kr</strong></div>
      <div class="row"><span class="no">Afvis</span><span class="yes">Godkend</span></div>`;
    return card;
  };
  const cursorTo = (fast) => {
    const yes = card.querySelector(".yes"), k = fit._k;
    const r = yes.getBoundingClientRect(), s = stage.getBoundingClientRect();
    const x = (r.left - s.left) / k + r.width / k * .45, y = (r.top - s.top) / k + r.height / k * .55;
    if (fast) { cur.style.transform = `translate(${x}px, ${y}px)`; return; }
    cur.style.transition = "none"; cur.style.transform = `translate(${x + 170}px, ${y + 120}px)`; cur.style.opacity = 1;
    void cur.offsetWidth;
    cur.style.transition = "transform .9s cubic-bezier(.5, 0, .2, 1), opacity .3s"; cur.style.transform = `translate(${x}px, ${y}px)`;
  };
  const approve = () => { card.classList.add("ok"); card.querySelector(".badge").textContent = "Godkendt"; card.querySelector(".yes").textContent = "Godkendt ✓"; };

  /* ------------------------------------------------ the film: evening, night, morning */
  const TASK = "En webshop med min keramik";
  const NIGHT_FROM = 19 * 60 + 44, NIGHT_TO = 26 * 60 + 10, MORNING = 31 * 60 + 50;
  let typingEl = null;
  const STEPS = [
    [0, (f) => setBeat(0, 5400, f)],
    [500, (f) => typeInto(TASK, 38, f)],
    [1850, () => send.classList.add("on")],
    [2150, (f) => { if (!f) { send.classList.add("press"); later(140, () => send.classList.remove("press")); } }],
    [2300, (f) => { send.classList.remove("on"); cmp.classList.remove("typed"); cmp.textContent = "Besked…"; add(bubble("me", TASK), f); }],
    [2700, (f) => { if (!f) { typingEl = typing(); add(typingEl, f); } }],
    [3700, (f) => { typingEl?.remove(); add(bubble("ag", "Godt. Jeg bygger virksomheden: butik, betaling, bogføring og kundeservice."), f); }],
    ...TEAM.map((a, i) => [4300 + i * 260, () => hire[a.id].classList.add("in")]),
    [5400, (f) => { setSky("night"); setIcon(true); setBeat(1, 7200, f); tween(6800, (p) => setClock(lerp(NIGHT_FROM, NIGHT_TO, p)), f); }],
    [5500, () => room.classList.add("in")],
    [5900, () => { cf.classList.remove("sel"); room.classList.add("sel"); setHeader("room"); msgs.replaceChildren(when("I aften")); openPc(true); showScreen("bo"); }],
    [6250, (f) => reveal("bo", f)],
    [6600, (f) => say("bo", "MobilePay virker nu.", f)],
    [7900, (f) => { showScreen("freja"); reveal("freja", f); }],
    [8200, (f) => say("freja", "24 produktsider er klar.", f)],
    [9500, (f) => { showScreen("dagny"); reveal("dagny", f); }],
    [9800, (f) => say("dagny", "Priser og moms er sat op.", f)],
    [11100, (f) => { showScreen("astrid"); reveal("astrid", f); }],
    [11400, (f) => say("astrid", "Kundeservice er klar.", f)],
    [12600, (f) => { setSky("dawn"); setIcon(false); setBeat(2, 6800, f); tween(1000, (p) => setClock(lerp(NIGHT_TO, MORNING, p)), f); }],
    [13600, (f) => {
      openPc(false); room.classList.remove("sel"); cf.classList.add("sel"); setHeader("cf");
      msgs.replaceChildren(when("I dag 7.50")); add(bubble("ag", "Godmorgen! Din virksomhed er klar til at åbne."), f);
    }],
    [13900, (f) => add(approval(), f)],
    [14800, (f) => { if (!f) cursorTo(false); }],
    [15750, (f) => { if (!f) card.querySelector(".yes").classList.add("press"); }],
    [15900, () => { card.querySelector(".yes").classList.remove("press"); approve(); }],
    [16400, (f) => {
      cur.style.opacity = 0; stage.classList.add("open-shop"); pc.classList.add("shop"); openPc(true); showScreen("shop"); reveal("shop", f);
      tween(3600, (p) => setClock(lerp(MORNING, MORNING + 82, p)), f);
    }],
    [17500, () => $("order1").classList.add("in")],
    [18400, () => $("order2").classList.add("in")],
  ];
  const END = 19400;

  const reset = () => {
    stop();
    setSky("eve"); setIcon(false); setClock(19 * 60 + 40); setBeat(-1, 0, true);
    cf.classList.add("sel"); room.classList.remove("in", "sel");
    Object.values(hire).forEach((h) => h.classList.remove("in", "writing"));
    setHeader("cf");
    const hello = el("img", "hello"); hello.src = "/avatars/crown.png"; hello.alt = "";
    msgs.replaceChildren(hello, when("I dag 19.40"), bubble("ag", "Hej! Jeg er din Co-Founder. Hvad skal vi bygge?"));
    cmp.classList.remove("typed"); cmp.textContent = "Besked…"; send.classList.remove("on", "press");
    openPc(false); pc.classList.remove("shop"); stage.classList.remove("open-shop");
    Object.values(scr).forEach((s) => { s.classList.remove("on"); s.querySelectorAll(".in, .ok").forEach((n) => n.classList.remove("in", "ok")); });
    card = null; cur.style.transition = "none"; cur.style.opacity = 0;
  };
  /* Loops while on screen: hold the approved frame, fade, start the evening again.
     playFrom(T) sets everything before T at once, then plays on from T, so a
     beat label can rewind or skip ahead to its own start. The new state is set
     with transitions off while the window is still faded out, and only then
     fades in, so nothing visibly undoes itself at a restart. */
  const HOLD = 4500, FADE = 450;
  const playFrom = (T) => {
    film.classList.add("instant");
    reset();
    STEPS.filter(([t]) => t < T).forEach(([, fn]) => fn(true));
    void film.offsetWidth;
    later(40, () => {
      film.classList.remove("instant");
      void film.offsetWidth;
      film.classList.remove("fade");
      STEPS.filter(([t]) => t >= T).forEach(([t, fn]) => later(t - T, () => fn(false)));
      later(END + HOLD - T, () => { film.classList.add("fade"); later(FADE, () => playFrom(0)); });
    });
  };
  const play = () => playFrom(0);
  const BEATS = [0, 5400, 12600], BEAT_ENDS = [5300, 12500, END];
  const jump = (T) => {
    film.classList.add("instant");
    reset();
    film.classList.remove("fade");
    STEPS.filter(([t]) => t <= T).forEach(([, fn]) => fn(true));
    void film.offsetWidth;
    requestAnimationFrame(() => requestAnimationFrame(() => film.classList.remove("instant")));
  };

  let on = false;
  const start = () => { on = true; if (quiet) jump(END); else play(); };
  const halt = () => { on = false; film.classList.add("instant"); reset(); film.classList.remove("fade"); void film.offsetWidth; film.classList.remove("instant"); };
  /* the three labels under the film: click one to replay from it (reduced motion shows where it ends) */
  lis.forEach((li, i) => li.querySelector("button").addEventListener("click", () => {
    on = true;
    if (quiet) jump(BEAT_ENDS[i]); else playFrom(BEATS[i]);
  }));

  reset();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && e.intersectionRatio >= .45 && !on && !document.hidden) start();
      else if (!e.isIntersecting && on) halt();
    }), { threshold: [0, .45] }).observe(fit);
    /* a hidden tab stops the film; coming back plays it again if it is on screen */
    document.addEventListener("visibilitychange", () => {
      const r = fit.getBoundingClientRect();
      if (document.hidden) { if (on) halt(); }
      else if (!on && r.top < innerHeight && r.bottom > 0) start();
    });
  } else jump(END);
})();

/* The falling steps of the price grow once when they come into view. */
(() => {
  const steps = document.getElementById("steps");
  if (!steps) return;
  if (!("IntersectionObserver" in window)) { steps.classList.add("on"); return; }
  const seen = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { steps.classList.add("on"); seen.disconnect(); } }, { threshold: .35 });
  seen.observe(steps);
})();

/* The deal plays while it is on screen. */
(() => {
  const deal = document.getElementById("deal");
  if (!deal) return;
  if (!("IntersectionObserver" in window)) { deal.classList.add("on"); return; }
  new IntersectionObserver((es) => es.forEach((e) => deal.classList.toggle("on", e.isIntersecting)), { threshold: .2 }).observe(deal);
})();
