/* The family pages. Loaded after site.js, which brings the cast (figures with
   living eyes) to any page that has them.
   A section with data-clip plays its short clip when it arrives and resets
   when it has left, so it plays again on every visit. A product screen
   (data-scene) plays a longer clip that loops while it is in view. The page
   itself scrolls the normal way. Under reduced motion everything rests on its
   last frame, which is what the markup holds. */
import { figureOf, mountFigures, runFigures } from "./figures.js";

(() => {
  const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canWatch = "IntersectionObserver" in window;
  const rand = (a, b) => a + Math.random() * (b - a);
  const ease = (p) => (p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);

  const clips = [...document.querySelectorAll("[data-clip]")];
  if (quiet || !canWatch) clips.forEach((c) => c.classList.add("on"));
  else {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && e.intersectionRatio >= .45) e.target.classList.add("on");
      else if (!e.isIntersecting) e.target.classList.remove("on");
    }), { threshold: [0, .45] });
    clips.forEach((c) => io.observe(c));
  }

  /* figures outside a product screen (the team on the company's box, the side panel in the platform's door) move
     while they are on screen */
  if (!quiet && canWatch) {
    const io = new IntersectionObserver((es) => es.forEach((e) => runFigures(e.target, e.isIntersecting)));
    document.querySelectorAll("[data-figs]").forEach((node) => io.observe(node));
  }

  /* ---------------------------------------------------------------- the product screens
     One clip: build(api) puts the screen back to its first frame, books what happens when, and says how
     long the whole thing is. It then starts again, for as long as the screen is in view. */
  const clip = (build) => {
    let timers = [], frames = new Set(), live = false;
    const api = {
      at: (ms, fn) => { timers.push(setTimeout(() => { if (live) fn(); }, ms)); },
      frame: (fn) => { const loop = (now) => { frames.delete(id); if (!live || fn(now) === false) return; id = requestAnimationFrame(loop); frames.add(id); }; let id = requestAnimationFrame(loop); frames.add(id); },
    };
    const stop = () => { live = false; timers.forEach(clearTimeout); timers = []; frames.forEach(cancelAnimationFrame); frames.clear(); };
    const play = () => { stop(); live = true; api.at(build(api), play); };
    return { play, stop };
  };
  const off = (...els) => els.forEach((e) => { if (e) { e.classList.add("x-off"); e.classList.remove("is-in"); } });
  const on = (e) => { if (e) { e.classList.remove("x-off"); e.classList.add("is-in"); } };
  const again = (e, cls) => { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); };
  /* the line under an agent's name. A live one ("Arbejder") has a wave of ink through its letters and turns the
     green mark on, as in the app. */
  const LIVE = new Set(["Arbejder", "Bruger sin computer", "Skriver"]);
  const say = (row, text, cls = "") => {
    const line = row?.querySelector("small");
    if (!line) return;
    const live = LIVE.has(text);
    line.className = cls;
    if (live && !quiet) { const word = document.createElement("span"); word.className = "x-wave"; [...text].forEach((ch, i) => { const letter = document.createElement("i"); letter.textContent = ch; letter.style.setProperty("--d", `${i * 37.5}ms`); word.append(letter); }); line.replaceChildren(word); }
    else line.textContent = text;
    row.classList.toggle("is-on", live);
  };
  mountFigures();
  document.querySelectorAll(".x-row.is-on").forEach((row) => say(row, row.querySelector("small").textContent));
  const typeIn = (api, el, text, t0, per = 44) => {
    api.at(t0, () => el.classList.add("is-typing"));
    [...text].forEach((_, i) => api.at(t0 + i * per, () => { el.textContent = text.slice(0, i + 1); }));
    return t0 + text.length * per;
  };
  /* the visitor's cursor inside one screen: where it points is measured, so it holds at every width */
  const cursor = (app) => {
    const cur = app.querySelector(".x-cur");
    const spot = (el, fx, fy) => { const a = app.getBoundingClientRect(), r = el.getBoundingClientRect(); return r.width && a.width ? [r.left - a.left + r.width * fx, r.top - a.top + r.height * fy] : null; };
    const put = (p, ms) => { cur.style.transitionDuration = `${ms}ms, 250ms`; cur.style.transform = `translate(${p[0].toFixed(1)}px, ${p[1].toFixed(1)}px)`; };
    return {
      home() { cur.classList.remove("is-on", "is-down"); const a = app.getBoundingClientRect(); put([a.width * .8, a.height * .94], 0); },
      to(el, fx = .5, fy = .5, ms = 650) { const p = spot(el, fx, fy); if (p) { cur.classList.add("is-on"); put(p, ms); } },
      press(ms = 170) { cur.classList.add("is-down"); setTimeout(() => cur.classList.remove("is-down"), ms); },
      hold(down) { cur.classList.toggle("is-down", down); },
      away() { cur.classList.remove("is-on"); },
    };
  };
  const drag = (api, cur, handle, set, from, to, t0, ms) => {
    api.at(t0 - 850, () => cur.to(handle, .5, .5, 750));
    api.at(t0, () => { cur.hold(true); handle.classList.add("is-held"); const s = performance.now(); api.frame((now) => { const p = Math.min(1, (now - s) / ms); set(from + (to - from) * ease(p)); cur.to(handle, .5, .5, 0); return p < 1; }); });
    api.at(t0 + ms + 140, () => { cur.hold(false); handle.classList.remove("is-held"); });
  };

  const scenes = {
    /* 1: how a company starts. The Co-Founder writes first: what it understood, and one question. In the
       same breath it hires the first four, each named by its work; a hire is laid into the side panel like a
       card, reads "Ansat i dag" and is at work a moment later. Then the talk goes on. */
    hold(root) {
      const k = (n) => root.querySelector(`[data-k="${n}"]`);
      const rows = [...root.querySelectorAll(".x-row")], cf = root.querySelector(".x-cf");
      const txt = root.querySelector(".x-txt"), field = root.querySelector(".x-field");
      const boot = k("boot"), busy = k("busy"), cfFig = figureOf(cf), busyFig = figureOf(busy);
      return (api) => {
        off(k("h1"), k("h2"), k("h3"), k("m1"), k("h4"), busy, ...rows);
        rows.forEach((row) => { row.classList.remove("is-hired"); say(row, "Ansat i dag"); figureOf(row)?.set("Idle"); });
        cf.classList.remove("is-on"); cfFig?.set("Idle");
        txt.textContent = ""; txt.classList.remove("is-typing"); field.classList.remove("has-text", "is-sent");
        boot.classList.remove("x-off", "is-out"); boot.classList.add("is-in");
        /* while it works the Co-Founder juggles, in the side panel and as its small figure in the thread */
        const work = (yes) => { cf.classList.toggle("is-on", yes); cfFig?.set(yes ? "Working" : "Idle"); busyFig?.set("Idle"); if (yes) { on(busy); busyFig?.set("Working"); } else off(busy); };
        api.at(1500, () => boot.classList.add("is-out"));
        api.at(1950, () => { off(boot); work(true); });
        api.at(3900, () => { off(busy); on(k("h1")); });
        api.at(4500, () => on(k("h2")));
        api.at(5200, () => on(busy));
        rows.forEach((row, i) => {
          const t = 5800 + i * 1300;
          api.at(t, () => { row.classList.remove("x-off"); row.classList.add("is-hired"); const fig = figureOf(row); fig?.set("Working"); fig?.set("Idle"); });
          api.at(t + 1600, () => { say(row, "Arbejder"); figureOf(row)?.set("Working"); });
        });
        let t = 5800 + rows.length * 1300 + 900;
        api.at(t, () => { work(false); on(k("h3")); });
        t += 1900;
        const end = typeIn(api, txt, "Folk, der vil give en god gave", t, 38);
        api.at(t, () => field.classList.add("has-text"));
        api.at(end + 350, () => field.classList.add("is-sent"));
        api.at(end + 500, () => { txt.textContent = ""; txt.classList.remove("is-typing"); field.classList.remove("has-text", "is-sent"); on(k("m1")); });
        api.at(end + 1200, () => work(true));
        api.at(end + 3000, () => { work(false); on(k("h4")); });
        return end + 3000 + 4600;
      };
    },
    /* 2: the agent's computer shows by itself as a small live window over the thread. "Gå ind" makes it
       fill the thread. On it the agent runs Blender from its terminal and puts the pictures into the shop it
       is building in its browser. The computer has one pointer: the agent moves it, and so can the member. */
    computer(root) {
      const app = root.querySelector(".x-app"), cur = cursor(app);
      const k = (n) => root.querySelector(`[data-k="${n}"]`);
      const pc = k("pc"), tty = k("tty"), hero = k("hero"), heroImg = k("heroimg"), re = k("re"), ptr = k("ptr"), dsk = ptr.parentElement;
      const cups = ["c0", "c1", "c2", "c3"].map(k);
      const CMD = "blender -b kop.blend -P billeder.py";
      const point = (x, y) => { ptr.style.left = `${x.toFixed(1)}%`; ptr.style.top = `${y.toFixed(1)}%`; };
      const pointAt = (el, fx = .5, fy = .5) => { const d = dsk.getBoundingClientRect(), r = el.getBoundingClientRect(); if (d.width && r.width) point(((r.left + r.width * fx - d.left) / d.width) * 100, ((r.top + r.height * fy - d.top) / d.height) * 100); };
      const show = (glaze) => { heroImg.src = `/made/kop-${glaze}.webp`; again(heroImg, "is-in"); };
      return (api) => {
        let typed = "", done = false;
        const out = [];
        const paint = () => { tty.innerHTML = `<b>$</b> ${typed}${out.map((line) => `\n${line}`).join("")}${done ? "\n<b>$</b> " : ""}`; };
        off(k("m1"), k("a1"), pc, k("enter"), ...cups);
        pc.classList.remove("is-big", "is-hover");
        cups.forEach((cup) => { cup.classList.remove("is-sel"); cup.style.visibility = ""; });
        hero.classList.add("is-empty"); heroImg.src = "/made/kop-ler.webp"; heroImg.classList.remove("is-in");
        re.classList.remove("is-spin"); ptr.style.opacity = ""; ptr.classList.remove("is-click"); point(20, 34);
        paint(); cur.home();
        api.at(500, () => on(k("m1")));
        api.at(1700, () => on(k("a1")));
        api.at(2500, () => on(pc));
        [...CMD].forEach((_, i) => api.at(3000 + i * 48, () => { typed = CMD.slice(0, i + 1); paint(); }));
        api.at(3300, () => cur.to(pc, .5, .5, 800));
        api.at(4150, () => { pc.classList.add("is-hover"); on(k("enter")); });
        api.at(4850, () => cur.press());
        api.at(5050, () => { off(k("enter")); pc.classList.remove("is-hover"); pc.classList.add("is-big"); });
        api.at(5400, () => cur.away());
        api.at(5800, () => { out.push("Blender 4.3.2"); paint(); });
        for (let s = 0; s <= 8; s++) api.at(6100 + s * 140, () => { out[1] = `Fra:1 | Sample ${s * 8}/64`; paint(); });
        api.at(7400, () => { out.push("Saved: img/kop-ler.png"); paint(); pointAt(re); });
        api.at(8200, () => { again(ptr, "is-click"); re.classList.add("is-spin"); });
        api.at(8550, () => { hero.classList.remove("is-empty"); show("ler"); on(cups[0]); });
        ["sand", "mos", "nat"].forEach((glaze, i) => {
          const cup = cups[i + 1], t = 9050 + i * 640;
          api.at(t, () => { out.push(`Saved: img/kop-${glaze}.png`); paint(); cup.classList.remove("x-off"); cup.style.visibility = "hidden"; pointAt(cup, .5, .42); });
          api.at(t + 430, () => { cup.style.visibility = ""; on(cup); });
        });
        api.at(11100, () => { done = true; paint(); });
        api.at(11500, () => cur.to(cups[3], .5, .42, 850));
        api.at(12300, () => { ptr.style.opacity = "0"; });
        api.at(12450, () => { cur.press(); cups[3].classList.add("is-sel"); show("nat"); });
        api.at(14600, () => cur.away());
        return 16800;
      };
    },
    /* 3: the apps sit in the drawer under the company's name, and an app is a page of its own. Three of
       them: the cup on a turntable with its parts named, three directions to choose between, the numbers. */
    apps(root) {
      const app = root.querySelector(".x-app"), cur = cursor(app);
      const $ = (id) => document.getElementById(id);
      const tileList = [...root.querySelectorAll(".x-tile")], tiles = Object.fromEntries(tileList.map((t) => [t.dataset.app, t]));
      const views = Object.fromEntries([...root.querySelectorAll(".x-view")].map((v) => [v.dataset.v, v]));
      const open = (id) => { for (const [v, el] of Object.entries(views)) el.classList.toggle("is-on", v === id); for (const [t, el] of Object.entries(tiles)) el.classList.toggle("is-sel", t === id); };
      /* the turntable: 36 pictures on one sheet, and where each named part is in every one of them */
      const tt = root.querySelector(".x-tt"), obj = tt.parentElement;
      const T = JSON.parse($("x-tracks")?.textContent || "{}"), N = T.hank?.length || 36;
      /* the lip, the glaze and the foot go all the way round, so their marks stay where they are; the handle turns */
      const parts = Object.keys(T).map((id) => ({ still: id !== "hank", track: T[id], dot: obj.querySelector(`.x-dot[data-p="${id}"]`), line: obj.querySelector(`line[data-p="${id}"]`), label: obj.querySelector(`.x-part[data-p="${id}"]`) }));
      let shown = 0;
      const frame = (f) => {
        const i = ((Math.round(f) % N) + N) % N;
        shown = f;
        tt.style.backgroundPosition = tt.dataset.g ? "" : `${(i % 6) * 20}% ${Math.floor(i / 6) * 20}%`;
        const o = obj.getBoundingClientRect(), t = tt.getBoundingClientRect();
        if (!o.width) return;
        const labels = parts.map((p) => p.label.getBoundingClientRect());
        parts.forEach((p, n) => {
          const [x, y, seen] = p.track[tt.dataset.g || p.still ? 0 : i];
          const px = t.left - o.left + x * t.width, py = t.top - o.top + y * t.height, l = labels[n], left = p.label.classList.contains("x-pl");
          p.dot.style.left = `${px.toFixed(1)}px`; p.dot.style.top = `${py.toFixed(1)}px`;
          p.line.setAttribute("x1", (left ? l.right - o.left + 7 : l.left - o.left - 7).toFixed(1)); p.line.setAttribute("y1", (l.top - o.top + l.height * .3).toFixed(1));
          p.line.setAttribute("x2", px.toFixed(1)); p.line.setAttribute("y2", py.toFixed(1));
          for (const el of [p.dot, p.line, p.label]) el.classList.toggle("is-hid", !seen);
        });
      };
      const vars = Object.fromEntries([...root.querySelectorAll(".x-var span")].map((v) => [v.dataset.g, v]));
      const glaze = (g) => { for (const [id, el] of Object.entries(vars)) el.classList.toggle("is-on", id === g); if (g === "ler") delete tt.dataset.g; else tt.dataset.g = g; again(tt, "is-swap"); frame(0); };
      const dirs = [...root.querySelectorAll(".x-dir")], rec = root.querySelector(".x-rec");
      const over = (n) => dirs.forEach((d, i) => d.classList.toggle("is-over", i === n));
      /* the numbers: each part is rounded first and the rest is yours, so they always add up */
      const md = { price: 329, n: 160 }, bars = [...($("md-wf")?.children || [])], zero = root.querySelector(".x-ch-0");
      const kr = (v) => `${Math.round(v).toLocaleString("da-DK")} kr`;
      const model = () => {
        const p = Math.round(md.price), n = Math.round(md.n), vat = Math.round(p * .2), fee = Math.round(p * .08), you = p - vat - 42 - 36 - 40 - fee, month = you * n - 6500;
        $("md-pf").style.width = $("md-pk").style.left = `${(((md.price - 149) / 300) * 100).toFixed(1)}%`;
        $("md-nf").style.width = $("md-nk").style.left = `${(((md.n - 20) / 380) * 100).toFixed(1)}%`;
        $("md-p").textContent = kr(p); $("md-n").textContent = String(n); $("md-you").textContent = kr(you);
        $("md-zero").textContent = `${Math.ceil(6500 / you)} kopper`;
        $("md-mon").textContent = `${month < 0 ? "−" : ""}${kr(Math.abs(month))}`;
        let level = p;
        [[p, 0, kr(p)], ...[vat, 42, 36, 40, fee].map((v) => { level -= v; return [v, level, `−${v}`]; }), [you, 0, kr(you)]].forEach(([h, b, text], i) => {
          const bar = bars[i].firstElementChild, tag = bars[i].lastElementChild;
          bar.style.height = `${((h / 449) * 100).toFixed(2)}%`; bar.style.bottom = `${((b / 449) * 100).toFixed(2)}%`;
          tag.style.bottom = `${(((b + h) / 449) * 100).toFixed(2)}%`; tag.textContent = text;
        });
        const top = 205 * 400, y = (v) => 62 - ((v + 6500) / top) * 58, x = (m) => (m / 400) * 300, end = you * 400 - 6500;
        $("md-line").setAttribute("y1", y(-6500).toFixed(1)); $("md-line").setAttribute("y2", y(end).toFixed(1));
        zero.setAttribute("y1", y(0).toFixed(1)); zero.setAttribute("y2", y(0).toFixed(1));
        $("md-area").setAttribute("d", `M${x(6500 / you).toFixed(1)} ${y(0).toFixed(1)} L300 ${y(end).toFixed(1)} L300 ${y(0).toFixed(1)} Z`);
        $("md-dot").setAttribute("cx", x(n).toFixed(1)); $("md-dot").setAttribute("cy", y(month).toFixed(1));
      };
      model(); frame(0);
      addEventListener("resize", () => frame(shown));
      return (api) => {
        open("kop"); glaze("ler"); tt.classList.remove("is-swap"); over(-1);
        dirs.forEach((d) => d.classList.remove("is-pick")); rec.textContent = "Anbefalet";
        md.price = 249; md.n = 80; model(); cur.home();
        $("md-pk").classList.remove("is-held"); $("md-nk").classList.remove("is-held");
        api.at(150, () => tileList.forEach((t, i) => { t.style.animationDelay = `${80 + i * 40}ms`; again(t, "is-in"); }));
        /* the cup: take it and turn it, then see it in another glaze */
        api.at(1400, () => cur.to(tt, .4, .52, 800));
        api.at(2300, () => { cur.hold(true); const s = performance.now(); api.frame((now) => { const p = Math.min(1, (now - s) / 2400), e = ease(p); frame(e * 22); cur.to(tt, .4 + e * .3, .52, 0); return p < 1; }); });
        api.at(4850, () => cur.hold(false));
        api.at(5300, () => cur.to(vars.nat, .5, .5, 650));
        api.at(6050, () => { cur.press(); glaze("nat"); });
        /* the look: three directions, one picked */
        api.at(7500, () => cur.to(tiles.udtryk, .5, .4, 750));
        api.at(8350, () => { cur.press(); open("udtryk"); });
        api.at(9100, () => cur.to(dirs[1], .5, .7, 750));
        api.at(9500, () => over(1));
        api.at(10500, () => cur.to(dirs[0], .5, .7, 750));
        api.at(10900, () => over(0));
        api.at(11800, () => { cur.press(); dirs[0].classList.add("is-pick"); rec.textContent = "Valgt"; });
        /* the numbers: move the price, then the cups sold */
        api.at(13100, () => cur.to(tiles.tal, .5, .4, 750));
        api.at(13950, () => { cur.press(); open("tal"); over(-1); });
        drag(api, cur, $("md-pk"), (v) => { md.price = v; model(); }, 249, 329, 15500, 1600);
        drag(api, cur, $("md-nk"), (v) => { md.n = v; model(); }, 80, 160, 18300, 1500);
        api.at(20500, () => cur.away());
        return 22500;
      };
    },
    /* 4: an agent that needs you turns into a question mark in its own colour, and asks in the thread with
       pictures to answer by. One click, the question folds into an exchange, and the work goes on. */
    valg(root) {
      const app = root.querySelector(".x-app"), cur = cursor(app);
      const k = (n) => root.querySelector(`[data-k="${n}"]`);
      const opts = [...root.querySelectorAll(".x-q-o span")], row = root.querySelector(".x-row.is-sel"), fig = figureOf(row), busyFig = figureOf(k("busy"));
      return (api) => {
        off(k("a1"), k("q"), k("qa"), k("m1"), k("busy"), k("a2"));
        opts.forEach((o) => o.classList.remove("is-pick", "is-pressed"));
        say(row, "Arbejder"); fig?.set("Working");
        cur.home();
        api.at(900, () => on(k("a1")));
        /* its work waits on you: the figure jumps, turns and comes back as a "?" in its own colour */
        api.at(2000, () => { on(k("q")); say(row, "Venter på dig: Hvilken kop forrest?", "is-wait"); fig?.set("Waiting", "question"); });
        api.at(4700, () => cur.to(opts[2], .5, .45, 850));
        api.at(5700, () => { cur.press(); opts[2].classList.add("is-pressed"); });
        api.at(5870, () => { opts[2].classList.remove("is-pressed"); opts[2].classList.add("is-pick"); });
        api.at(6700, () => { off(k("q")); on(k("qa")); on(k("m1")); say(row, "Arbejder"); fig?.set("Working"); cur.away(); });
        api.at(7400, () => { on(k("busy")); busyFig?.set("Idle"); busyFig?.set("Working"); });
        /* done: it cheers */
        api.at(10400, () => { off(k("busy")); on(k("a2")); say(row, "Mos står forrest i butikken"); fig?.set("Idle"); fig?.play("cheer"); });
        return 15500;
      };
    },
  };
  document.querySelectorAll("[data-scene]").forEach((root) => {
    const make = scenes[root.dataset.scene];
    if (!make) return;
    const c = clip(make(root));
    if (quiet || !canWatch) return;
    let playing = false, inView = false;
    const start = () => { playing = true; runFigures(root, true); c.play(); };
    const halt = () => { playing = false; runFigures(root, false); c.stop(); };
    new IntersectionObserver((es) => es.forEach((e) => {
      inView = e.isIntersecting && e.intersectionRatio >= .4;
      if (inView && !playing && !document.hidden) start();
      else if (!e.isIntersecting && playing) halt();
    }), { threshold: [0, .4] }).observe(root.querySelector(".x-scr"));
    /* a hidden tab stops the clip; coming back starts it again from its first frame, if the screen is still in view */
    document.addEventListener("visibilitychange", () => { if (document.hidden) { if (playing) halt(); } else if (inView && !playing) start(); });
  });

  /* ---------------------------------------------------------------- the deal
     One sentence that is always true, and five amounts to try it with. The steps must match
     Settings → Company in the app and /vilkaar: 10 % of the first 100.000 kr of a month's sales,
     5 % to 250.000, 2 % to 500.000, 1 % to 1 mio., 0,2 % above. */
  const pay = document.getElementById("pay");
  if (pay) {
    const STEPS = [[100000, .1], [250000, .05], [500000, .02], [1000000, .01], [Infinity, .002]];
    const fee = (s) => { let from = 0, sum = 0; for (const [to, rate] of STEPS) { if (s > from) sum += (Math.min(s, to) - from) * rate; from = to; } return sum; };
    const kr = (n) => `${Math.round(n).toLocaleString("da-DK")} kr`;
    const $ = (id) => document.getElementById(id);
    const picks = [...pay.querySelectorAll(".pay-pick button")], steps = [...pay.querySelectorAll(".pay-steps li")];
    let shown = 150000, raf = 0;
    const draw = (s) => {
      shown = s;
      $("pay-sales").textContent = kr(s);
      $("pay-fee").textContent = kr(fee(s));
      $("pay-share").innerHTML = s < 1 ? "<b>Gratis</b>, indtil du sælger." : `Det er <b>${((fee(s) / s) * 100).toFixed(1).replace(".", ",")} %</b> af dit salg.`;
      $("pay-keep").textContent = kr(s - fee(s));
      $("pay-get").textContent = kr(fee(s));
      $("pay-part").style.width = s < 1 ? "0" : `${Math.max(.7, (fee(s) / s) * 100).toFixed(2)}%`;
      pay.classList.toggle("is-none", s < 1);
      const at = STEPS.findIndex(([to]) => s <= to);
      steps.forEach((li, i) => li.classList.toggle("is-on", s > 0 && i <= at));
    };
    const go = (to, ms = 520) => {
      cancelAnimationFrame(raf);
      picks.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.v) === to)));
      if (quiet) return draw(to);
      const from = shown, t0 = performance.now();
      const step = (now) => { const p = Math.min(1, (now - t0) / ms); draw(from + (to - from) * ease(p)); if (p < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    };
    let auto = !quiet && canWatch, timers = [];
    const stopAuto = () => { auto = false; timers.forEach(clearTimeout); timers = []; };
    /* said aloud once, for the amount that was picked (the numbers in the sentence change many times on their way) */
    const tell = (s) => { const live = $("pay-live"); if (live) live.textContent = s < 1 ? "Sælger du for 0 kr på en måned, betaler du 0 kr. Gratis, indtil du sælger." : `Sælger du for ${kr(s)} på en måned, betaler du ${kr(fee(s))}. Det er ${((fee(s) / s) * 100).toFixed(1).replace(".", ",")} % af dit salg.`; };
    picks.forEach((b) => b.addEventListener("click", () => { stopAuto(); go(Number(b.dataset.v)); tell(Number(b.dataset.v)); }));
    draw(150000);
    /* when the section arrives it tries three amounts once, then rests on the example; the first click takes over */
    if (auto) new IntersectionObserver((es) => es.forEach((e) => {
      if (!auto) return;
      if (e.isIntersecting && e.intersectionRatio >= .6 && !timers.length) {
        go(0, 1);
        [[900, 50000], [2500, 500000], [4300, 150000]].forEach(([ms, v]) => timers.push(setTimeout(() => go(v, 800), ms)));
      } else if (!e.isIntersecting) { timers.forEach(clearTimeout); timers = []; }
    }), { threshold: [0, .6] }).observe(pay);
  }

  /* lights blink on their own irregular clock, like the figures' eyes; never while out of sight */
  const blinkers = [...document.querySelectorAll(".sig[data-blink], .ask .askbox, .pay, .lit3d[data-blink]")];
  if (!quiet) blinkers.forEach((node) => {
    const blink = () => { node.classList.add("blink"); setTimeout(() => node.classList.remove("blink"), rand(90, 130)); };
    const loop = () => setTimeout(() => {
      const r = node.getBoundingClientRect();
      if (!document.hidden && r.bottom > 0 && r.top < innerHeight) { blink(); if (Math.random() < .2) setTimeout(blink, 280); }
      loop();
    }, rand(2400, 5800));
    loop();
  });
})();
