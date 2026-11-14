/* The cast: still bodies, living eyes. A figure never nods, hovers or follows
   the pointer. It looks somewhere with a quick flick, holds the look for a
   length of its own, and blinks on a separate, irregular clock, so nothing
   repeats as a loop. A body is the product's artwork without eyes
   (public/cast/*-body.webp, made with the product's own avatar-appearance.js);
   the eyes are the roster's capsules from its motion-model.js. Figures rest
   while they are off screen, in a hidden tab, and under reduced motion. */
const FIGS = (() => {
  const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* per eye: x, y, width, height, rotation, in the figure's 100-unit frame */
  const FACES = {
    crown: [[56.74, 55.25, 5.96, 14.79, -10.81], [69.44, 53.79, 5.92, 14.59, -10.85]],
    rocket: [[50.03, 44.68, 5.61, 13.64, -11], [61.96, 43.1, 5.6, 13.56, -11.11]],
    flame: [[53.94, 64.09, 5.81, 14.6, -14.82], [66.32, 62.78, 5.81, 14.52, -15.25]],
    acorn: [[54.32, 58.08, 6.21, 15.35, -16.36], [67.32, 56.55, 6.12, 15.29, -16.61]],
    planet: [[56.5, 39.7, 6.25, 14.75, -17], [69.2, 38.1, 6.25, 14.75, -17]],
    heart: [[65.35, 45.45, 6.56, 16.86, -9.49], [78.89, 45.43, 6.41, 16.86, -9.99]],
  };
  /* where each body's own edges are (left, right, foot), so figures can stand on a line, evenly apart */
  const EDGE = { crown: [6.3, 93.5, 91.4], rocket: [14.3, 85.7, 97.1], flame: [17.4, 82.6, 97.1], acorn: [10.4, 89.6, 93.8], planet: [2.9, 96.6, 88], heart: [4.9, 94.8, 94.8] };
  /* places to look; the eyes sit to the right of every body, so there is more room to the left */
  const LOOKS = [[0, 0], [0, 0], [-5.4, .4], [-3.2, -2.2], [2.6, -.4], [-1.6, 3.2], [2.2, 2], [-4.4, 2.4]];
  const rand = (a, b) => a + Math.random() * (b - a);
  const rigs = new Map();

  const gaze = (rig, x, y) => {
    rig.eyes.style.setProperty("--gt", `${Math.round(rand(55, 90))}ms`);
    rig.eyes.style.setProperty("--gx", x.toFixed(2));
    rig.eyes.style.setProperty("--gy", y.toFixed(2));
  };
  const blink = (rig) => { rig.node.classList.add("blink"); setTimeout(() => rig.node.classList.remove("blink"), rand(80, 120)); };
  const nextLook = (rig) => {
    clearTimeout(rig.look);
    if (!rig.awake) return;
    rig.look = setTimeout(() => {
      if (performance.now() > rig.held) { const [x, y] = LOOKS[Math.floor(Math.random() * LOOKS.length)]; gaze(rig, x + rand(-.6, .6), y + rand(-.5, .5)); }
      nextLook(rig);
    }, Math.random() < .12 ? rand(3600, 6500) : rand(450, 3400));
  };
  const nextBlink = (rig) => {
    clearTimeout(rig.blink);
    if (!rig.awake) return;
    rig.blink = setTimeout(() => { blink(rig); if (Math.random() < .2) setTimeout(() => blink(rig), 260); nextBlink(rig); }, rand(2100, 5600));
  };
  const wake = (rig, on) => {
    if (quiet || rig.awake === on) return;
    rig.awake = on;
    if (on) { nextLook(rig); nextBlink(rig); } else { clearTimeout(rig.look); clearTimeout(rig.blink); }
  };
  const seen = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => { const rig = rigs.get(e.target); rig.inView = e.isIntersecting; wake(rig, e.isIntersecting && !document.hidden); }))
    : null;
  document.addEventListener("visibilitychange", () => rigs.forEach((rig) => wake(rig, rig.inView && !document.hidden)));

  document.querySelectorAll(".fig[data-fig]").forEach((node) => {
    const id = node.dataset.fig;
    const img = new Image(); img.alt = ""; img.draggable = false;
    /* a figure shows once its body is there, so the eyes never stand alone */
    img.addEventListener("load", () => node.classList.add("ready"));
    /* no body (an old browser without WebP, a lost file): the whole figure as one picture, with its own
       eyes. The Co-Founder's whole picture is the film's. */
    img.addEventListener("error", () => { if (!node.classList.contains("flat")) { node.classList.add("flat"); img.src = id === "crown" ? "/avatars/crown.png" : `/cast/${id}.png`; } });
    img.src = `/cast/${id}-body.webp`;
    const eyes = document.createElement("span"); eyes.className = "fig-eyes";
    FACES[id].forEach(([x, y, w, h, r]) => {
      const eye = document.createElement("i");
      eye.style.cssText = `left:${(x - w / 2).toFixed(2)}%;top:${(y - h / 2).toFixed(2)}%;width:${w}%;height:${h}%;--r:${r}deg`;
      eyes.append(eye);
    });
    const [left, right, foot] = EDGE[id];
    node.style.setProperty("--l", (left / 100).toFixed(3));
    node.style.setProperty("--r", ((100 - right) / 100).toFixed(3));
    node.style.setProperty("--foot", (foot / 100).toFixed(3));
    node.replaceChildren(img, eyes);
    const rig = { node, eyes, awake: false, inView: !seen, held: 0, look: 0, blink: 0 };
    rigs.set(node, rig);
    if (seen) seen.observe(node); else wake(rig, true);
  });

  /* a look with a reason (the box takes focus, a number lands): held for a while, then the eyes are their own again */
  const lookAt = (nodes, x, y, hold = 1400) => [...nodes].forEach((node, i) => {
    const rig = rigs.get(node);
    if (!rig || quiet) return;
    setTimeout(() => { gaze(rig, x + rand(-.5, .5), y + rand(-.4, .4)); rig.held = performance.now() + hold + rand(0, 500); }, i * rand(30, 90));
  });
  return { lookAt };
})();

/* The composer and the kinds of business. The page has the box twice: under
   the headline, and at the end with the whole team on it.
   It grows like the web client's (conversation.ts #autosize): a one-line pill
   until the text wraps or a file is attached, then a taller box with the
   buttons underneath, up to five lines. The app link carries the idea and the
   kind; the app does not read them yet.
   Attachments (button, drag and drop, paste) are built but switched off with
   data-attach="off" on the box until the web client can take an upload hand-off:
   until then they would be dropped silently (Jonas, 2026-10-04). */
/* the kinds of business, each with a short example said the way anyone would say it */
const TYPES = [
  { id: "webshop", name: "Webshop", ex: "En webshop med keramik", icon: '<path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>' },
  { id: "marketing", name: "Marketingbureau", ex: "Et marketingbureau", icon: '<path d="M4 10v4h3l6 4V6L7 10z"/><path d="M17 9.5a3.5 3.5 0 0 1 0 5"/>' },
  { id: "cafe", name: "Café og restaurant", ex: "En café med takeaway", icon: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M9 3.5v2M12 3.5v2"/>' },
  { id: "radgivning", name: "Rådgivning", ex: "Bæredygtig rådgivning", icon: '<rect x="4" y="8" width="16" height="11" rx="2"/><path d="M9 8V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2M4 13h16"/>' },
  { id: "handvaerk", name: "Håndværk", ex: "Et malerfirma i Aarhus", icon: '<path d="M14.5 5.5l4 4-2 2-4-4z"/><path d="M12.5 7.5L5 15l4 4 7.5-7.5"/>' },
  { id: "app", name: "App eller software", ex: "En app til hundepassere", icon: '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4"/>' },
];
const carriesFiles = (e) => [...(e.dataTransfer?.types || [])].includes("Files");
/* a dropped file must never replace the page: only a box that takes attachments lets one in */
["dragover", "drop"].forEach((ev) => addEventListener(ev, (e) => {
  if (carriesFiles(e) && !e.target.closest?.('.askbox[data-attach="on"]')) { e.preventDefault(); e.dataTransfer.dropEffect = "none"; }
}));

const composer = (form, types, look, first = 0) => {
  /* a page without the box (the company's home, the calm product pages) has nothing to set up */
  if (!form) return;
  const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const comp = form.querySelector(".askbox"), idea = form.querySelector("textarea"), go = form.querySelector(".go");
  const fileIn = form.querySelector('input[type="file"]'), files = form.querySelector(".files");
  const attachOn = comp.dataset.attach === "on";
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
  /* whoever stands on the box looks down into it when someone starts to write */
  idea.addEventListener("focus", () => FIGS.lookAt(form.querySelectorAll(".fig"), look[0], look[1], 1800));

  /* the placeholder writes out example ideas until someone picks a kind or types; one timer only */
  const IDEAS = TYPES.map((t) => t.ex);
  let ii = first, ci = IDEAS[first].length, del = true, timer = 0, shown = true;
  idea.placeholder = IDEAS[first];
  if ("IntersectionObserver" in window) new IntersectionObserver((es) => { shown = es[es.length - 1].isIntersecting; }).observe(form);
  const later = (ms) => { clearTimeout(timer); timer = setTimeout(cycle, ms); };
  function cycle() {
    if (picked) return;
    if (document.hidden || !shown || document.activeElement === idea || idea.value) return later(1200);
    const s = IDEAS[ii];
    if (!del) { ci++; idea.placeholder = s.slice(0, ci); if (ci >= s.length) { del = true; return later(2200); } }
    else { ci -= 2; idea.placeholder = s.slice(0, Math.max(0, ci)); if (ci <= 0) { del = false; ii = (ii + 1) % IDEAS.length; } }
    later(del ? 16 : 44);
  }
  if (!quiet) later(3000);

  /* ------------------------------------------------ kinds of business */
  /* a page may show only some of them: data-only on the group names their ids */
  if (types) TYPES.filter((t) => !types.dataset.only || types.dataset.only.split(" ").includes(t.id)).forEach((t) => {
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
};
/* the Co-Founder sits at the left end of the first box; the team stands along the last one */
composer(document.querySelector(".hero .ask"), document.getElementById("types"), [2.4, 4]);
/* the last box starts on another idea than the first one */
composer(document.querySelector(".close .ask"), null, [-.6, 4.6], 2);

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
  if (!film) return;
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

/* The deal, as one live sentence: "Sælger du for X på en måned, betaler du Y.
   Det er Z af dit salg." One slider under it. Its track is the five steps of
   monthly sales drawn as falling stairs, and its handle is the Co-Founder, who
   stands on the step the month has reached. A short clip plays once when the
   card comes into view (nothing sold, 50.000 kr, 150.000 kr) and plays again
   on a later visit; the first touch hands the slider to the visitor for good.
   The steps must match Settings → Company in the app and /vilkaar. */
(() => {
  const calc = document.getElementById("calc");
  if (!calc) return;
  const $ = (id) => document.getElementById(id);
  const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slide = $("calc-slide"), input = $("calc-in"), rider = $("calc-rider"), cur = $("calc-cur");
  const sales = $("calc-sales"), fee = $("calc-fee"), share = $("calc-share");
  const stairs = [...calc.querySelectorAll(".calc-stairs i")], steps = [...calc.querySelectorAll(".calc-steps li")];
  const fig = rider.querySelectorAll(".fig");
  const EDGE = [0, 100000, 250000, 500000, 1000000, 2000000], RATE = [.1, .05, .02, .01, .002];
  steps.forEach((li) => { li.querySelector("span").dataset.rate = `${li.querySelector("b").textContent} ·`; });

  const kr = (n) => `${Math.round(n).toLocaleString("da-DK")} kr`;
  const round = (v) => { const u = v < 100000 ? 1000 : v < 500000 ? 5000 : v < 1000000 ? 10000 : 50000; return Math.round(v / u) * u; };
  const toSales = (p) => { const x = Math.min(4.9999, Math.max(0, p) * 5), k = Math.floor(x); return round(EDGE[k] + (x - k) * (EDGE[k + 1] - EDGE[k])); };
  const toP = (v) => { const i = EDGE.findIndex((e) => v < e), k = i < 0 ? 4 : Math.max(0, i - 1); return (k + (v - EDGE[k]) / (EDGE[k + 1] - EDGE[k])) / 5; };
  /* which step the month's sales have reached (none while nothing is sold) */
  const stepOf = (v) => { if (v <= 0) return -1; const i = EDGE.slice(1, 5).findIndex((e) => v <= e); return i < 0 ? 4 : i; };
  /* each step's share is taken of the part of the month's sales that falls inside it */
  const due = (v) => RATE.reduce((sum, r, k) => sum + r * Math.max(0, Math.min(v, k === 4 ? Infinity : EDGE[k + 1]) - EDGE[k]), 0);

  /* where things are: read once, and again when the card changes width */
  let geo = null;
  const measure = () => {
    const thumb = rider.offsetWidth;
    geo = { thumb, travel: slide.clientWidth - thumb, tall: slide.clientHeight, stairs: stairs.map((s) => [s.offsetLeft, s.offsetWidth, s.offsetHeight]) };
  };
  /* auto: the clip still owns the slider; on: the clip has started on this visit to the card */
  let auto = !quiet && "IntersectionObserver" in window, on = false, last = 0;
  const render = (p) => {
    if (!geo) measure();
    last = p;
    const v = toSales(p), f = due(v), step = stepOf(v), at = Math.max(0, step);
    sales.textContent = kr(v); fee.textContent = kr(f);
    share.innerHTML = v > 0
      ? `Det er <b>${(f / v * 100).toLocaleString("da-DK", { maximumFractionDigits: 1 })} %</b> af dit salg.`
      : "<b>Gratis</b>, indtil du sælger.";
    /* the handle's middle, as the browser places its own thumb */
    const x = geo.thumb / 2 + p * geo.travel, up = geo.stairs[at][2];
    rider.style.transform = `translateX(${(x - geo.thumb / 2).toFixed(1)}px)`;
    rider.style.setProperty("--up", `${up}px`);
    /* a step is inked up to the handle's middle; nothing is inked while nothing is sold */
    stairs.forEach((s, i) => s.style.setProperty("--f", (step < 0 ? 0 : Math.max(0, Math.min(1, (x - geo.stairs[i][0]) / geo.stairs[i][1]))).toFixed(4)));
    steps.forEach((li, i) => { li.classList.toggle("on", i <= step); li.classList.toggle("now", i === at); });
    input.setAttribute("aria-valuetext", `Salg ${kr(v)}, du betaler ${kr(f)}`);
    /* in the clip the cursor's tip stays on the Co-Founder */
    /* (on its lower right side, so its face stays in view) */
    if (auto) cur.style.transform = `translate(${(x + geo.thumb * .2 + aim[0]).toFixed(1)}px, ${(geo.tall - up - geo.thumb * .24 + aim[1]).toFixed(1)}px)`;
  };
  let aim = [0, 0];
  const set = (p) => { input.value = Math.round(p * 1000); render(p); };
  addEventListener("resize", () => { geo = null; render(last); });

  /* the clip: nothing sold, then 50.000 kr, then 150.000 kr (one step down), where it rests */
  const REST = toP(150000);
  const STOPS = [[toP(50000), 1200, 2200], [REST, 1300, 1400]];
  const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  /* rest: the clip has played to its end and the slider waits on the example */
  let run = 0, timers = [], rest = false;
  const later = (ms, fn) => { const my = run; timers.push(setTimeout(() => { if (my === run) fn(); }, ms)); };
  const stop = () => { run++; rest = false; timers.forEach(clearTimeout); timers = []; };
  const letGo = () => { cur.style.opacity = 0; slide.classList.remove("held", "hint"); };
  const glide = (to, ms) => {
    const my = run, from = last, t0 = performance.now();
    const tick = (now) => { if (my !== run) return; const t = Math.min(1, (now - t0) / ms); set(from + (to - from) * ease(t)); if (t < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  const play = (i) => {
    if (i >= STOPS.length) {
      /* done: the cursor lets go and leaves; the slider waits for the visitor */
      rest = true;
      slide.classList.remove("held");
      cur.style.transition = "transform .9s cubic-bezier(.5, 0, .2, 1), opacity .5s .3s"; aim = [70, 64]; render(last); cur.style.opacity = 0;
      later(700, () => slide.classList.add("hint"));
      return;
    }
    const [to, ms, hold] = STOPS[i];
    glide(to, ms);
    /* the Co-Founder looks up at the sentence as the number lands */
    later(ms - 200, () => FIGS.lookAt(fig, -3.4, -2.6, 1300));
    later(ms + hold, () => play(i + 1));
  };
  const start = () => {
    stop(); letGo();
    /* the cursor comes in from below, takes the Co-Founder, and walks it along the steps */
    cur.style.transition = "none"; aim = [96, 78]; set(0);
    void cur.offsetWidth;
    cur.style.transition = "transform .8s cubic-bezier(.5, 0, .2, 1), opacity .3s"; cur.style.opacity = 1; aim = [0, 0]; render(0);
    later(900, () => { cur.style.transition = "opacity .3s"; slide.classList.add("held"); });
    later(1250, () => play(0));
  };
  /* the visitor takes the slider: whatever was moving it stops, and the marks go */
  const own = () => { auto = false; stop(); letGo(); };
  /* A finger on the handle may only be scrolling the page (on a touch screen the steps themselves let a
     touch through, see the styles). So a touch takes the slider when the amount changes, and if the
     browser then takes the touch for a scroll, nothing was chosen: it goes back to where it was. */
  let before = null;
  input.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") { before = null; own(); }
    else if (e.isPrimary) before = { auto, rest, p: last, hint: slide.classList.contains("hint"), moved: false };
  });
  input.addEventListener("input", () => { if (before) before.moved = true; own(); render(input.value / 1000); });
  input.addEventListener("pointerup", (e) => { if (e.isPrimary) before = null; });
  input.addEventListener("pointercancel", (e) => {
    if (!e.isPrimary) return;
    const b = before; before = null;
    if (!b || !b.moved) return;
    stop();
    auto = b.auto;
    /* the clip was still playing (or yet to play): it plays from its start; otherwise the amount comes back */
    if (b.auto && !b.rest) { if (on) start(); else set(0); return; }
    rest = b.rest; set(b.p);
    if (b.hint || b.rest) slide.classList.add("hint");
  });
  /* a tap on the steps (not on the handle) walks the Co-Founder there */
  slide.addEventListener("click", (e) => {
    if (e.target === input) return;
    if (!geo) measure();
    const p = Math.max(0, Math.min(1, (e.clientX - slide.getBoundingClientRect().left - geo.thumb / 2) / geo.travel));
    own(); if (quiet) set(p); else glide(p, 320);
  });
  /* an arrow key goes to the next amount the sentence can show (the slider's own steps are finer than that) */
  input.addEventListener("keydown", (e) => {
    /* with Alt, Ctrl or Cmd the key is the browser's (back, forward) */
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const dir = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!dir && !["Home", "End", "PageUp", "PageDown"].includes(e.key)) return;
    own();
    if (!dir) return;
    e.preventDefault();
    /* from the amount on screen (after a glide the handle can stand between two of the slider's positions) */
    const from = toSales(last);
    let n = dir > 0 ? Math.floor(last * 1000) : Math.ceil(last * 1000);
    do n += dir; while (n > 0 && n < 1000 && toSales(n / 1000) === from);
    n = Math.max(0, Math.min(1000, n));
    /* at either end there is no further amount, so nothing moves */
    if (toSales(n / 1000) !== from) set(n / 1000);
  });
  /* reached with the keyboard while the clip plays: it settles on the example, so nothing moves under the reader */
  input.addEventListener("focus", () => {
    let keyed = false;
    try { keyed = input.matches(":focus-visible"); } catch { /* an old browser: leave the clip alone */ }
    if (auto && keyed) { own(); set(REST); }
  });
  /* a rate under the steps takes the Co-Founder to the middle of its step */
  steps.forEach((li, i) => li.addEventListener("click", () => { own(); if (quiet) set((i + .5) / 5); else glide((i + .5) / 5, 520); }));

  /* at rest it shows the example the clip ends on; where the clip will play, it waits on its first frame */
  set(auto ? 0 : REST);
  if (!auto) slide.classList.add("hint");
  /* the handle's place depends on its own size, which is only known once its picture and the styles are in */
  addEventListener("load", () => { geo = null; render(last); });
  if (auto) {
    /* it starts when the slider itself is in view (a ratio of the whole card can be out of reach on a
       short screen) and resets when the card has left */
    new IntersectionObserver((es) => es.forEach((e) => {
      if (auto && e.intersectionRatio >= .98 && !on && !document.hidden) { on = true; start(); }
    }), { threshold: [.98, 1], rootMargin: "0px 0px -6% 0px" }).observe(input);
    new IntersectionObserver((es) => es.forEach((e) => {
      if (auto && !e.isIntersecting && on) { on = false; stop(); letGo(); set(0); }
    })).observe(calc);
    document.addEventListener("visibilitychange", () => {
      if (!auto) return;
      const r = input.getBoundingClientRect();
      if (document.hidden) { on = false; stop(); letGo(); }
      else if (!on && r.top > 0 && r.bottom < innerHeight) { on = true; start(); }
    });
  }
})();

/* The close: the film's team drops onto the box when the section arrives, the
   Co-Founder first and then the others from the middle out. They stand still
   after that. It resets when the section leaves, so it plays on every visit. */
(() => {
  const team = document.getElementById("team");
  if (!team) return;
  const figs = [...team.querySelectorAll(".fig")];
  const mid = figs.findIndex((f) => f.classList.contains("lead"));
  figs.map((f, i) => [f, Math.abs(i - mid) * 2 - (i < mid ? 1 : 0)]).sort((a, b) => a[1] - b[1]).forEach(([f], n) => f.style.setProperty("--i", n));
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) { team.classList.add("on"); return; }
  let timer = 0;
  new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting && e.intersectionRatio >= .6 && !team.classList.contains("on")) {
      team.classList.add("on");
      /* landed: everyone looks down at the box for a moment */
      timer = setTimeout(() => FIGS.lookAt(figs, -.6, 4.6, 1500), 1500);
    } else if (!e.isIntersecting) { clearTimeout(timer); team.classList.remove("on"); }
  }), { threshold: [0, .6] }).observe(team.parentElement);
})();
