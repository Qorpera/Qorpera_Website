/* qorpera.com: each section plays its own short clip of the app when it scrolls into view.
   Source of truth for the design: the approved proposal "Én sætning" (2026-09-28). */
(() => {
  const $ = (id) => document.getElementById(id);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, p) => a + (b - a) * p;
  const E = { out: (p) => 1 - (1 - p) ** 3, inOut: (p) => (p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2) };
  const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const html = (tag, cls, inner) => { const n = document.createElement(tag); if (cls) n.className = cls; if (inner != null) n.innerHTML = inner; return n; };
  const on = (el, v = true) => el.classList.toggle("on", !!v);
  const pot = (c, s) => `<div class="potshape s${s}" style="--pot:${c}"><i></i></div>`;
  const POTS = ["#E8D6C2", "#CFE0DC", "#F0CBC4", "#D7D3EA", "#E9CFB6", "#C6DDD7"];
  const hash = (i) => { const x = Math.sin(i * 91.7 + 13.1) * 43758.5; return x - Math.floor(x); };

  /* scale every fixed-size design to its column */
  const fits = [...document.querySelectorAll(".fit")];
  const sizeFit = (f) => { const w = parseFloat(getComputedStyle(f).getPropertyValue("--w")); f.style.setProperty("--k", f.clientWidth / w); };
  if ("ResizeObserver" in window) { const ro = new ResizeObserver((es) => es.forEach((e) => sizeFit(e.target))); fits.forEach((f) => ro.observe(f)); }
  addEventListener("resize", () => fits.forEach(sizeFit)); fits.forEach(sizeFit);

  /* headlines: split into masked words, keeping accent colours */
  for (const el of document.querySelectorAll(".kt")) {
    let i = 0;
    for (const line of el.querySelectorAll(".line")) {
      const nodes = [...line.childNodes]; line.textContent = "";
      for (const node of nodes) {
        const cls = node.nodeType === 1 ? node.className : "";
        for (const part of node.textContent.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { line.append(" "); continue; }
          const w = html("span", "w"), wi = html("span", cls ? `wi ${cls}` : "wi");
          wi.style.setProperty("--i", i++); wi.textContent = part; w.append(wi); line.append(w);
        }
      }
    }
  }

  /* a tiny clip engine: each scene has a reset and timed steps */
  function tween(ms, fn, ease = E.inOut, owner) {
    if (quiet) { fn(1); return; }
    const t0 = performance.now(); const job = { dead: false };
    if (owner) SCENES[owner].jobs.push(job);
    const step = (now) => { if (job.dead) return; const p = clamp((now - t0) / ms); fn(ease(p)); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
    return job;
  }
  const SCENES = {};
  function scene(name, { reset, steps, total }) { SCENES[name] = { reset, steps, total, timers: [], jobs: [] }; }
  function play(name) {
    const sc = SCENES[name]; const root = document.querySelector(`[data-scene="${name}"]`);
    sc.timers.forEach(clearTimeout); sc.timers = []; sc.jobs.forEach((j) => { j.dead = true; }); sc.jobs = [];
    sc.reset();
    for (const [t, fn] of sc.steps) sc.timers.push(setTimeout(fn, quiet ? 0 : t));
  }

  const TEAM = [
    { k: "clara", img: "flame", name: "Clara", role: "Marketingansvarlig", c: "#FF365E", c2: "#C81E45" },
    { k: "bo", img: "rocket", name: "Bo", role: "Webudvikler", c: "#3D6BE0", c2: "#1B3A9E" },
    { k: "freja", img: "heart", name: "Freja", role: "Produktdesigner", c: "#18C9BC", c2: "#07857C" },
    { k: "dagny", img: "planet", name: "Dagny", role: "Bogholder", c: "#4A4744", c2: "#1E1C1B" },
    { k: "astrid", img: "acorn", name: "Astrid", role: "Kundeservice", c: "#1FCB7E", c2: "#0B8A4F" },
    { k: "erik", img: "ghost", name: "Erik", role: "Juridisk ekspert", c: "#9A9A98", c2: "#5C5C5A" },
  ];
  const by = Object.fromEntries(TEAM.map((m) => [m.k, m]));
  const PEOPLE = { maya: { name: "Maya", img: "maya.jpg" }, alex: { name: "Alex", img: "alex.jpg" } };
  const hireRow = (m) => html("div", "hire", `<div class="fig" style="--c:${m.c}"><span class="body"><img src="/cast/${m.img}.png" alt=""></span><span class="wd"><i></i><i></i><i></i></span><span class="burst" style="--c:${m.c}">${Array.from({ length: 8 }, (_, j) => `<u style="--a:${j * 45 + 12}deg"></u>`).join("")}</span></div><div><b>${m.name}</b><span class="role">${m.role}</span></div>`);
  /* the rail subtitle: the role when idle, "Arbejder"/"Skriver" with the ink wave while busy */
  const setStatus = (row, text) => {
    const role = row.querySelector(".role");
    if (!text) { row.classList.remove("busy"); role.className = "role"; role.textContent = row.dataset.role; return; }
    row.classList.add("busy"); role.className = "role ink"; role.innerHTML = [...text].map((ch, j) => `<i style="--j:${j}">${ch}</i>`).join("");
  };
  /* now and then one or two agents write for a moment: the figure turns into its dots, the rail says "Skriver" */
  function writers(slots, onWrite) {
    let timer = 0, live = false, seen = true;
    const busy = new Set();
    const tick = () => {
      if (!live) return;
      if (seen) {
        const free = slots.filter((x) => !busy.has(x));
        const n = Math.min(free.length, hash(performance.now()) > .7 ? 2 : 1);
        for (let k = 0; k < n; k++) {
          const x = free.splice(Math.floor(Math.random() * free.length), 1)[0];
          busy.add(x); x.fig.classList.add("writing"); onWrite?.(x, true);
          setTimeout(() => { x.fig.classList.remove("writing"); onWrite?.(x, false); busy.delete(x); }, 1600 + Math.random() * 1400);
        }
      }
      timer = setTimeout(tick, 2600 + Math.random() * 2200);
    };
    return {
      start() { if (quiet || live) return; live = true; timer = setTimeout(tick, 900); },
      stop() { live = false; clearTimeout(timer); slots.forEach((x) => { x.fig.classList.remove("writing"); onWrite?.(x, false); }); busy.clear(); },
      watch(el) { if ("IntersectionObserver" in window) new IntersectionObserver((es) => { seen = es.some((e) => e.isIntersecting); }).observe(el); },
    };
  }
  const gm = (who, text) => {
    const p = PEOPLE[who], m = by[who];
    const img = p ? `<img class="person" src="/v24/people/${p.img}" alt="">` : `<img src="/cast/${m.img}.png" alt="">`;
    return html("div", p ? "msg gm human" : "msg gm", `${img}<div><small>${(p || m).name}</small><div class="b ag">${text}</div></div>`);
  };

  /* ------------------------------------------------ 1 · hero */
  const vision = "Et nordisk keramikmærke, der sælger online.";
  const hText = $("h-text"), hComp = $("h-comp"), heroFit = $("hero-fit"), heroCf = heroFit.querySelector(".cf");
  heroCf.append(html("i", "disc"));
  let heroSent = false;
  const drawComp = (n, sent) => {
    if (heroSent && !sent) return;
    if (sent || n === 0) { hText.className = "txt"; hText.textContent = "Besked…"; hComp.classList.remove("has"); return; }
    hText.className = "txt typed"; hText.innerHTML = `${vision.slice(0, n)}<span class="caret"></span>`; hComp.classList.add("has");
  };
  scene("hero", {
    reset() { heroSent = false; heroCf.classList.remove("busy"); drawComp(0); on($("h-me"), 0); on($("h-typing"), 0); on($("h-plan"), 0); heroFit.classList.remove("flat"); },
    steps: [
      [1000, () => tween(1900, (p) => drawComp(Math.round(vision.length * p)), (p) => p, "hero")],
      [3200, () => { heroSent = true; drawComp(0, true); on($("h-me")); heroFit.classList.add("flat"); }],
      [3700, () => { on($("h-typing")); heroCf.classList.add("busy"); }],
      [4900, () => { on($("h-typing"), 0); on($("h-plan")); heroCf.classList.remove("busy"); }],
    ],
    total: 5200,
  });

  /* ------------------------------------------------ 2 · the hires */
  const bHires = TEAM.map((m) => { const r = hireRow(m); r.dataset.role = m.role; $("b-hires").append(r); return r; });
  const railWriter = (x, on) => { if (x.row.classList.contains("busy")) setStatus(x.row, on ? "Skriver" : "Arbejder"); };
  const bWriting = writers(bHires.map((row) => ({ row, fig: row.querySelector(".fig") })), railWriter);
  bWriting.watch($("holdet"));
  scene("build", {
    reset() { bWriting.stop(); bHires.forEach((r) => { on(r, 0); setStatus(r, null); }); on($("b-room"), 0); on($("b-say1"), 0); on($("b-say2"), 0); },
    steps: [
      [150, () => on($("b-say1"))],
      ...bHires.map((r, i) => [800 + i * 420, () => on(r)]),
      ...bHires.map((r, i) => [1300 + i * 420, () => setStatus(r, "Arbejder")]),
      [5000, () => bWriting.start()],
      [4200, () => on($("b-room"))],
      [4700, () => on($("b-say2"))],
    ],
    total: 5000,
  });

  /* ------------------------------------------------ 3 · they talk */
  const tView = $("t-view");
  const TALK = [["clara", "Bo, kan shoppen tage MobilePay?"], ["bo", "Ja. Checkout er live i nat."], ["freja", "Produktbillederne ligger i Drev. 24 varer."], ["dagny", "Priserne er sat, fra 149 til 899 kr."], ["erik", "Handelsbetingelserne er klar til bunden af siden."]];
  const tMsgs = TALK.map(([w, t]) => { const n = gm(w, t); tView.append(n); return n; });
  const tTyping = html("div", "typing", "<i></i><i></i><i></i>"); tView.append(tTyping);
  scene("talk", {
    reset() { tMsgs.forEach((n) => on(n, 0)); on(tTyping, 0); },
    steps: tMsgs.flatMap((n, i) => [[250 + i * 850, () => { tTyping.style.setProperty("--c", by[TALK[i][0]].c); tView.append(tTyping); on(tTyping); }], [700 + i * 850, () => { on(tTyping, 0); tView.insertBefore(n, tTyping); on(n); }]]),
    total: 4800,
  });

  /* ------------------------------------------------ 4 · friends */
  const fView = $("f-view"), toast = $("f-toast");
  const FRIENDS = [["maya", "Jeg har fundet en leverandør af ler i Jylland."], ["clara", "Godt. Jeg skriver det ind i lanceringsmailen."], ["alex", "Dagny, kan vi også sende til Norge?"], ["dagny", "Ja. Fragt til Norge er 89 kr."]];
  const fMsgs = FRIENDS.map(([w, t]) => { const n = gm(w, t); fView.append(n); return n; });
  const join = (who, img) => { $("f-toast-img").src = `/v24/people/${PEOPLE[who].img}`; $("f-toast-txt").textContent = `${PEOPLE[who].name} er med`; on(toast); on(img); };
  scene("friends", {
    reset() { fMsgs.forEach((n) => on(n, 0)); on(toast, 0); on($("f-maya"), 0); on($("f-alex"), 0); $("f-inv").classList.remove("tap"); },
    steps: [
      [400, () => $("f-inv").classList.add("tap")], [600, () => $("f-inv").classList.remove("tap")],
      [800, () => join("maya", $("f-maya"))], [2000, () => on(toast, 0)],
      [2300, () => $("f-inv").classList.add("tap")], [2500, () => $("f-inv").classList.remove("tap")],
      [2700, () => join("alex", $("f-alex"))], [3800, () => on(toast, 0)],
      ...fMsgs.map((n, i) => [3300 + i * 900, () => on(n)]),
    ],
    total: 6200,
  });

  /* ------------------------------------------------ 5 · six computers */
  const codeLines = [
    `<span class="k">export async function</span> <span class="f">checkout</span>(kurv) {`,
    `  <span class="k">const</span> total = sum(kurv.varer);`,
    `  <span class="k">const</span> betaling = <span class="k">await</span> <span class="f">mobilePay</span>(total);`,
    `  <span class="k">if</span> (!betaling.ok) <span class="k">throw</span> <span class="s">"afvist"</span>;`,
    `  <span class="k">return</span> <span class="f">kvittering</span>(betaling);`,
    `}`,
  ];
  const SCREENS = {
    bo: ["checkout.ts", `<div class="body code-body"></div><span class="ok">✓ 38 tests bestået</span>`, "code"],
    freja: ["Produktsider", `<div class="body"><div class="cardgrid">${POTS.map((c, i) => `<div class="pc">${pot(c, i % 4)}</div>`).join("")}</div></div>`],
    dagny: ["Priser og moms", `<div class="body"><table><tr class="hd"><td>Vare</td><td>kr</td><td>moms</td></tr>${[["Skål", 249], ["Vase", 499], ["Kop", 149], ["Tallerken", 299], ["Kande", 899]].map(([n, p]) => `<tr class="row"><td>${n}</td><td>${p}</td><td>25 %</td></tr>`).join("")}</table></div>`],
    clara: ["Lanceringsmail", `<div class="body"><div class="mailh">Håndlavet keramik, nu online</div><div class="mailart">${pot("#fff", 1)}${pot("#fff", 0)}${pot("#fff", 3)}</div><div class="ln" data-w="92%"></div><div class="ln" data-w="70%"></div><span class="buy">Køb nu</span></div>`],
    astrid: ["Support-indbakke", `<div class="body inbox">${[["A", "Anna", "Sender I til Norge?"], ["M", "Mads", "Er glasuren fødevaregodkendt?"], ["S", "Sara", "Kan I gavepakke?"]].map(([i, n, q]) => `<div><em>${i}</em><div><b>${n}</b><span>${q}</span></div><span class="ck">✓</span></div>`).join("")}</div>`],
    erik: ["Handelsbetingelser", `<div class="body terms"><div class="h5">Handelsbetingelser</div>${[96, 88, 74, 92, 60, 84].map((w) => `<div class="ln" data-w="${w}%"></div>`).join("")}</div>`],
  };
  const tiles = ["bo", "freja", "dagny", "clara", "astrid", "erik"].map((k) => {
    const m = by[k]; const [title, body, cls] = SCREENS[k];
    const t = html("div", "tile", `<div class="frame" style="--c:${m.c}"><div class="ttl"><img src="/cast/${m.img}.png" alt=""><span>${m.name} · Computer</span><i class="live"></i></div><div class="fit scr-fit"><div class="inner scr ${cls || ""}"><div class="bar2"><i></i><i></i><i></i><span>${title}</span></div>${body}<svg class="cursor" viewBox="0 0 16 20"><path d="M1 1 L1 16 L5 12 L8 19 L11 18 L8 11 L14 11 Z" fill="${m.c}" stroke="#fff" stroke-width="1.4"/></svg></div></div></div>`);
    $("wall").append(t);
    return t;
  });
  tiles.forEach((t) => { const f = t.querySelector(".fit"); fits.push(f); sizeFit(f); if ("ResizeObserver" in window) new ResizeObserver(() => sizeFit(f)).observe(f); });
  const q = (i, s) => tiles[i].querySelectorAll(s);
  const codeEl = tiles[0].querySelector(".code-body"), codeOk = tiles[0].querySelector(".ok");
  const codePlain = codeLines.map((l) => l.replace(/<[^>]+>/g, "")), codeTotal = codePlain.join("\n").length;
  const drawCode = (p) => { let left = Math.floor(codeTotal * p); const out = []; for (let i = 0; i < codeLines.length; i++) { const plain = codePlain[i]; if (left >= plain.length) { out.push(codeLines[i]); left -= plain.length + 1; } else { if (left > 0) out.push(plain.slice(0, left) + "▍"); break; } } codeEl.innerHTML = out.join("\n"); };
  const lns = (i, go) => q(i, ".ln").forEach((n) => { n.style.width = go ? n.dataset.w : "0"; });
  const cursors = tiles.map((t) => t.querySelector(".cursor"));
  let cursorJob = null;
  function cursorsLoop() {
    if (quiet) return;
    const t0 = performance.now(); const job = { dead: false }; cursorJob = job;
    const step = (now) => { if (job.dead) return; const s = (now - t0) / 1000; cursors.forEach((c, i) => { const a = s * (.9 + i * .11) + i * 1.7; c.style.transform = `translate(${170 + Math.cos(a) * (95 + i * 7)}px, ${104 + Math.sin(a * 1.3) * 52}px)`; }); requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  scene("wall", {
    reset() { tiles.forEach((t) => on(t, 0)); drawCode(0); codeOk.style.opacity = 0; q(1, ".pc").forEach((n) => on(n, 0)); q(2, "tr.row").forEach((n) => on(n, 0)); on(q(3, ".mailart")[0], 0); lns(3, 0); q(3, ".buy")[0].style.opacity = 0; q(4, ".ck").forEach((n) => on(n, 0)); lns(5, 0); if (cursorJob) cursorJob.dead = true; },
    steps: [
      ...tiles.map((t, i) => [i * 110, () => on(t)]),
      [700, () => { tween(3800, (p) => drawCode(p), (p) => p, "wall"); cursorsLoop(); }],
      ...[0, 1, 2, 3, 4, 5].map((i) => [900 + i * 480, () => on(q(1, ".pc")[i])]),
      ...[0, 1, 2, 3, 4].map((i) => [1000 + i * 520, () => on(q(2, "tr.row")[i])]),
      [1100, () => on(q(3, ".mailart")[0])], [2200, () => lns(3, 1)], [3600, () => { q(3, ".buy")[0].style.opacity = 1; }],
      ...[0, 1, 2].map((i) => [1500 + i * 1100, () => on(q(4, ".ck")[i])]),
      [800, () => lns(5, 1)],
      [4700, () => { codeOk.style.opacity = 1; }],
    ],
    total: 5000,
  });
  q(5, ".ln").forEach((n, i) => { n.style.transitionDelay = `${i * 380}ms`; n.style.transitionDuration = ".9s"; });

  /* ------------------------------------------------ 6 · the night, then delivery */
  const nightSec = $("natten"), nViz = $("n-viz"), nView = $("n-view");
  const nHires = TEAM.map((m, i) => { const r = hireRow(m); r.dataset.role = m.role; r.classList.add("on"); setStatus(r, "Arbejder"); r.classList.add("breathing"); r.querySelector(".burst").remove(); $("n-hires").append(r); return r; });
  const nWriting = writers(nHires.map((row) => ({ row, fig: row.querySelector(".fig") })), railWriter);
  nWriting.watch($("natten")); nWriting.start();
  const NIGHT = [["bo", "Freja, jeg skal bruge billederne i 2x.", 23 * 60 + 14], ["freja", "Uploadet. 48 filer.", 23 * 60 + 20], ["dagny", "Fragt koster 39 kr. Gratis over 500 kr.", 24 * 60 + 40], ["clara", "Lanceringsmailen er skrevet. Erik, kan du tjekke den?", 26 * 60 + 5], ["erik", "Tjekket. Det holder.", 26 * 60 + 11], ["astrid", "FAQ'en er skrevet ud fra produktnoterne.", 28 * 60 + 48]];
  nView.append(html("span", "when", "I dag 22.10"));
  const early = [gm("dagny", "Priserne er sat, fra 149 til 899 kr."), gm("erik", "Handelsbetingelserne er klar til bunden af siden.")];
  early.forEach((n) => { n.classList.add("on"); n.style.animation = "none"; nView.append(n); });
  const nMsgs = NIGHT.map(([w, t]) => { const n = gm(w, t); nView.append(n); return n; });
  const ICON = {
    pr: `<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.5" fill="none" stroke="#111" stroke-width="2"/><circle cx="6" cy="18" r="2.5" fill="none" stroke="#111" stroke-width="2"/><circle cx="18" cy="18" r="2.5" fill="none" stroke="#111" stroke-width="2"/><path d="M6 8.5v7M18 15.5V10a3 3 0 0 0-3-3h-4" fill="none" stroke="#111" stroke-width="2"/><path d="M12 4l-2 3 2 3" fill="none" stroke="#111" stroke-width="2"/></svg>`,
    grid: `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="2" fill="#111"/><rect x="13" y="4" width="7" height="7" rx="2" fill="#111"/><rect x="4" y="13" width="7" height="7" rx="2" fill="#111"/><rect x="13" y="13" width="7" height="7" rx="2" fill="#111"/></svg>`,
    ok: `<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#1FB85F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    mail: `<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="#111" stroke-width="2"/><path d="M4 7l8 6 8-6" fill="none" stroke="#111" stroke-width="2"/></svg>`,
    doc: `<svg viewBox="0 0 24 24"><path d="M7 3h7l4 4v14H7z" fill="none" stroke="#111" stroke-width="2" stroke-linejoin="round"/><path d="M10 12h5M10 16h5" stroke="#111" stroke-width="2"/></svg>`,
    inbox: `<svg viewBox="0 0 24 24"><path d="M4 13l2.5-7h11L20 13v5H4z" fill="none" stroke="#111" stroke-width="2" stroke-linejoin="round"/><path d="M4 13h5l1 2h4l1-2h5" fill="none" stroke="#111" stroke-width="2"/></svg>`,
    loop: `<svg viewBox="0 0 24 24"><path d="M17 3l3 3-3 3M20 6H8a4 4 0 0 0-4 4v1M7 21l-3-3 3-3M4 18h12a4 4 0 0 0 4-4v-1" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  };
  const SHIP = [["bo", "Åbnede en pull request", "MobilePay-checkout", "pr"], ["freja", "Designede 24 produktsider", "", "grid"], ["dagny", "Satte moms og bogføring op", "", "ok"], ["clara", "Planlagde lanceringsmailen", "lør kl. 08.00", "mail"], ["erik", "Skrev handelsbetingelserne", "", "doc"], ["astrid", "Åbnede support-indbakken", "", "inbox"], ["dagny", "Ny rutine: salgsrapport", "hver mandag kl. 9", "loop"]];
  const ships = SHIP.map(([w, what, em, ic], i) => { const m = by[w]; const n = html("div", `ship${i === 6 ? " routine" : ""}`, `<img src="/cast/${m.img}.png" alt=""><div class="t"><b>${m.name}</b>${what}${em ? `<em>${em}</em>` : ""}</div><span class="ic">${ICON[ic]}</span>`); $("ships").append(n); return n; });
  const kN = $("k-night"), kS = $("k-ship");
  const setClock = (mins) => { const mm = Math.floor(mins) % 1440; $("n-digits").textContent = `${String(Math.floor(mm / 60)).padStart(2, "0")}:${String(mm % 60).padStart(2, "0")}`; $("n-day").textContent = mins >= 1440 ? "LØRDAG" : "FREDAG"; nMsgs.forEach((n, i) => on(n, mins >= NIGHT[i][2])); };
  scene("night", {
    reset() { setClock(22 * 60 + 14); nightSec.classList.remove("dawn-on"); nViz.classList.remove("shipping"); ships.forEach((n) => on(n, 0)); kN.classList.remove("post"); kS.classList.remove("on", "settled"); },
    steps: [
      [300, () => tween(5400, (p) => setClock(lerp(22 * 60 + 14, 29 * 60 + 2, p)), E.inOut, "night")],
      [5900, () => { kN.classList.remove("settled"); kN.classList.add("post"); kS.classList.remove("settled"); kS.classList.add("on"); settle(kS); nViz.classList.add("shipping"); nightSec.classList.add("dawn-on"); tween(2600, (p) => setClock(lerp(29 * 60 + 2, 30 * 60 + 55, p)), E.out, "night"); }],
      ...ships.map((n, i) => [6300 + i * 260, () => on(n)]),
    ],
    total: 8400,
  });

  /* ------------------------------------------------ 7 · the shop */
  const shop = $("shop");
  shop.innerHTML = `<div class="chrome"><i></i><i></i><i></i><div class="url"><svg width="13" height="13" viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7" rx="2" fill="#8e8e93"/><path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="#8e8e93" stroke-width="1.8"/></svg>lerhave.dk</div></div>
    <div class="page"><div class="nav part"><b>LERHAVE</b><span>Butik</span><span>Historier</span><span>Om os</span></div>
    <div class="hero2 part"><div><div class="h1">Håndlavet i Danmark.</div><p>Stentøj til hverdagens borde.</p><span class="sbtn">Se kollektionen</span></div><div class="art">${pot("#E9CFB6", 0)}${pot("#C6DDD7", 1)}${pot("#F1C7BD", 2)}</div></div>
    <div class="grid4">${[["Skål", "249 kr"], ["Vase", "499 kr"], ["Kop", "149 kr"], ["Kande", "899 kr"]].map(([n, p], i) => `<div class="item part"><div class="img">${pot(POTS[i], i)}</div><b>${n}</b><span>${p}</span></div>`).join("")}</div></div>`;
  const parts = shop.querySelectorAll(".part");
  $("rq-shop").innerHTML = shop.innerHTML;
  scene("shop", {
    reset() { on(shop, 0); parts.forEach((n) => on(n, 0)); on($("s-by"), 0); },
    steps: [[100, () => on(shop)], ...[...parts].map((n, i) => [700 + i * 240, () => on(n)]), [2400, () => on($("s-by"))]],
    total: 2800,
  });

  /* ------------------------------------------------ 8 · the decision */
  const card = $("card"), badge = $("card-badge"), yes = $("yes"), dCur = $("d-cur");
  const CARD_INFO = $("card-ico").innerHTML;
  let approved = false;
  const CARD_OK = '<svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const row = card.querySelector(".row");
  function decided() {
    const sc = SCENES.decide; sc.timers.forEach(clearTimeout); sc.timers = [];
    dCur.style.opacity = 0; yes.classList.remove("hint", "press");
    row.inert = true; row.querySelectorAll("button").forEach((b) => { b.disabled = true; });
  }
  function approve() {
    if (approved) return; approved = true;
    decided();
    const sc = SCENES.decide;
    card.classList.add("approving"); yes.classList.remove("hint");
    sc.timers.push(setTimeout(() => { card.classList.add("ok"); badge.textContent = "Godkendt"; $("card-ico").innerHTML = CARD_OK; $("rq-live").textContent = "Åbner kl. 10.00"; }, quiet ? 0 : 900));
  }
  yes.addEventListener("click", approve);
  $("no").addEventListener("click", () => {
    if (approved) return; approved = true;
    decided();
    card.classList.add("no"); badge.textContent = "Afvist";
  });
  const curTo = (x, y, ms) => { dCur.style.transition = `transform ${ms}ms cubic-bezier(.5,0,.2,1), opacity .3s`; dCur.style.transform = `translate(${x}px, ${y}px)`; };
  const btnPos = () => { const inner = card.closest(".inner"), k = parseFloat(inner.parentElement.style.getPropertyValue("--k")) || 1; const r = yes.getBoundingClientRect(), b = inner.getBoundingClientRect(); return [(r.left - b.left) / k + (r.width / k) * .45, (r.top - b.top) / k + (r.height / k) * .55]; };
  scene("decide", {
    reset() { approved = false; row.inert = false; row.querySelectorAll("button").forEach((b) => { b.disabled = false; }); card.classList.remove("ok", "approving", "no"); badge.textContent = "Afventer beslutning"; $("rq-live").textContent = "Går live kl. 10.00"; $("card-ico").innerHTML = CARD_INFO; yes.classList.remove("press"); yes.classList.add("hint"); dCur.style.transition = "none"; dCur.style.opacity = 0; const [x, y] = btnPos(); dCur.style.transform = `translate(${x + 150}px, ${y + 110}px)`; },
    steps: [
      [4200, () => { dCur.style.opacity = 1; const [x, y] = btnPos(); curTo(x, y, 900); }],
      [5200, () => yes.classList.add("press")], [5350, () => { yes.classList.remove("press"); approve(); }],
      [6300, () => { dCur.style.opacity = 0; }],
    ],
    total: 6000,
  });

  /* ------------------------------------------------ 9 · open for business */
  const ORD = [["2 × skål", "498 kr", "10.02", 0], ["Vase", "499 kr", "10.05", 1], ["4 kopper", "596 kr", "10.09", 2], ["Kande + 2 kopper", "1.197 kr", "10.14", 3], ["Tallerkensæt", "1.196 kr", "10.21", 0], ["Vase + skål", "748 kr", "10.26", 1], ["Gavekort", "500 kr", "10.30", 2]];
  const orders = ORD.map(([what, amt, t, s], i) => html("div", "order", `<div class="thumb">${pot(POTS[i % 6], s)}</div><div class="txt"><b>Ny ordre</b>${what}</div><div class="amt"><b>${amt}</b><em>${t}</em></div>`));
  const REV = 18960, W = 470, H = 130;
  const chartPts = Array.from({ length: 40 }, (_, i) => { const x = i / 39; return [x, clamp(Math.pow(x, 1.25) + Math.sin(i * 1.7) * .035 + Math.sin(i * .6) * .03)]; });
  const drawMoney = (g) => {
    $("o-num").textContent = `${Math.round(REV * g).toLocaleString("da-DK")} kr`;
    const pts = chartPts.slice(0, Math.max(2, Math.round(chartPts.length * g))).map(([x, y]) => [x * W, H - y * H * .95]);
    const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
    $("o-line").setAttribute("d", line); $("o-area").setAttribute("d", `${line} L${pts[pts.length - 1][0].toFixed(1)} ${H} L0 ${H} Z`);
  };
  const ordersEl = $("orders");
  const showOrders = (n) => { ordersEl.replaceChildren(...orders.slice(0, n).reverse().slice(0, 5)); const first = ordersEl.firstChild; if (first) requestAnimationFrame(() => requestAnimationFrame(() => on(first))); orders.slice(0, n).forEach((o, i) => { if (i < n - 1) on(o); }); };
  scene("open", {
    reset() { drawMoney(0); orders.forEach((o) => on(o, 0)); ordersEl.replaceChildren(); },
    steps: [[200, () => tween(4600, drawMoney, E.out, "open")], ...orders.map((_, i) => [400 + i * 620, () => showOrders(i + 1)])],
    total: 4900,
  });

  /* ------------------------------------------------ play each clip when it arrives */
  const settle = (k) => { clearTimeout(k._st); k._st = setTimeout(() => k.classList.add("settled"), 2600); };
  const kick = (root) => {
    root.querySelectorAll(".kt").forEach((k) => { if (k.id !== "k-ship") { k.classList.add("on"); settle(k); } });
    const name = root.dataset.scene;
    if (name === "hero" && !quiet) { heroFit.classList.remove("enter"); void heroFit.offsetWidth; heroFit.classList.add("enter"); clearTimeout(heroFit._t); heroFit._t = setTimeout(() => heroFit.classList.remove("enter"), 2600); }
    if (name && SCENES[name]) play(name);
  };
  /* leaving a section puts it back to its first frame, so the next visit plays it again */
  const rest = (root) => {
    const sc = SCENES[root.dataset.scene];
    if (sc) { sc.timers.forEach(clearTimeout); sc.timers = []; sc.jobs.forEach((j) => { j.dead = true; }); sc.jobs = []; sc.reset(); }
    root.querySelectorAll(".kt").forEach((k) => { clearTimeout(k._st); k.classList.remove("on", "post", "settled"); });
  };
  const roots = [...document.querySelectorAll("[data-scene]")];
  roots.forEach((r) => { const name = r.dataset.scene; SCENES[name]?.reset(); });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const r = e.target;
      if (e.isIntersecting && (e.intersectionRatio >= .2 || e.intersectionRect.height >= innerHeight * .45) && !r._playing) { r._playing = true; kick(r); }
      else if (!e.isIntersecting && r._playing) { r._playing = false; rest(r); }
    }), { threshold: [0, .02, .05, .1, .15, .2] });
    roots.forEach((r) => io.observe(r));
  } else roots.forEach(kick);
  /* the hero plays at once, whatever the observer does */
  const heroRoot = roots.find((r) => r.dataset.scene === "hero");
  if (heroRoot && !heroRoot._playing) { heroRoot._playing = true; kick(heroRoot); }

  /* ------------------------------------------------ the end: write your own */
  const end = $("skriv"), idea = $("idea"), go = $("go");
  const castWriting = writers([...document.querySelectorAll("#cast .slot:not(.crown)")].map((fig) => ({ fig })));
  castWriting.watch(end);
  let endT = 0;
  if ("IntersectionObserver" in window) new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting && e.intersectionRatio >= .3 && !end.classList.contains("on")) { end.classList.add("on"); clearTimeout(endT); endT = setTimeout(() => castWriting.start(), 2200); startTyping(); }
    else if (!e.isIntersecting && end.classList.contains("on")) { end.classList.remove("on"); clearTimeout(endT); castWriting.stop(); }
  }), { threshold: [0, .3] }).observe(end);
  else end.classList.add("on");
  const IDEAS = ["Et nordisk keramikmærke, der sælger online", "Et cykelværksted med online booking", "Et nyhedsbrev om dansk design", "En app til lokale madmarkeder"];
  let ii = 0, ci = 0, del = false;
  let typingOn = false;
  function startTyping() { if (quiet || typingOn) return; typingOn = true; setTimeout(cycle, 600); }
  function cycle() {
    if (!end.classList.contains("on")) { typingOn = false; return; }
    if (document.activeElement === idea || idea.value) return setTimeout(cycle, 1200);
    const s = IDEAS[ii];
    if (!del) { ci++; idea.placeholder = s.slice(0, ci); if (ci >= s.length) { del = true; return setTimeout(cycle, 1800); } }
    else { ci -= 2; idea.placeholder = s.slice(0, Math.max(0, ci)); if (ci <= 0) { del = false; ii = (ii + 1) % IDEAS.length; } }
    setTimeout(cycle, del ? 18 : 45);
  }
  idea.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); go.click(); } });
})();
