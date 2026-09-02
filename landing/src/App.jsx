// biome-ignore-all lint/a11y/useValidAnchor: These hash links navigate real sections; handlers enhance sticky scrolling and close the mobile menu.
import {
  Check,
  LinuxLogo,
  List,
  Play,
  Plus,
  X,
} from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { NAME, DOMAINS, YEAR } from "./brand.js";
import { BrandLockup } from "./Brand.jsx";
import { AgentAvatar } from "./AgentAvatar.jsx";
import { ProductPreview } from "./ProductPreview.jsx";
import { ProductFilm } from "./ProductFilm.jsx";
import { PersonAvatar } from "./PersonAvatar.jsx";
import { MotionHero, MotionProvider, useMotion } from "./Motion.jsx";
import { Faq, Jobs, useReveal } from "./Sections.jsx";

/* People and agent identities from the approved V24 product demo. */
const friends = [
  { name: "Daniel Mayers", role: "Startede den", photo: "daniel" },
  { name: "Maya Chen", role: "Bygger", photo: "maya" },
];

const sharedStaff = [
  { name: "crown" }, { name: "rocket" }, { name: "flame" },
  { name: "ghost" }, { name: "acorn" }, { name: "planet" }, { name: "heart" },
];

/* What the visitor is actually on. Detected after mount, never during render:
 * the Sites build prerenders this page, and a guess baked into the HTML would
 * be wrong for most people who load it. Until it resolves the button just
 * says "Download", which is true on every platform. */
const RELEASES_URL = "https://github.com/Qorpera/Qorpera_Base_Releases/releases/latest";
const RELEASES_API = "https://api.github.com/repos/Qorpera/Qorpera_Base_Releases/releases/latest";

/* Only ever claim an OS we actually ship a build for. The releases repo
 * publishes an arm64 macOS dmg and nothing else -- no Windows, no Linux, no
 * Intel Mac -- so those visitors get a plain "Download" and the releases page
 * rather than a button promising a file that does not exist. The marks
 * themselves are drawn by PlatformIcon, not carried here. */
const PLATFORMS = {
  /* Apple Silicon is named because it is the only Mac build there is: an Intel
   * Mac that downloads this gets an app that will not launch. */
  mac:      { label: "macOS (Apple Silicon)", desktop: true, ships: true },
  windows:  { label: "Windows", desktop: true, ships: false },
  linux:    { label: "Linux", desktop: true, ships: false },
  /* Phones and tablets cannot run any of it. */
  handheld: { label: "computer", desktop: false },
};
/* A phone is not a Mac. The old test matched /Mac|iPhone|iPad|iPod/ and
 * returned "mac" for every one of them, so a phone was offered "Download til
 * macOS" and a tap fetched a 257MB disk image it can never open. Handhelds are
 * their own answer now -- this is desktop software and the button says so. */
function detectPlatform() {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent ?? "";
  const plat = `${navigator.userAgentData?.platform ?? ""} ${navigator.platform ?? ""}`;
  /* Handhelds first, and iPad before Mac: iPadOS reports itself as MacIntel,
   * so touch points are the only thing separating it from a desktop Mac. */
  if (/iPhone|iPod|Android|Mobile/i.test(ua)) return "handheld";
  if (/iPad/i.test(ua) || (/MacIntel/i.test(plat) && (navigator.maxTouchPoints ?? 0) > 1)) return "handheld";
  /* Client Hints when the browser has them -- it is the only field that is
   * actually authoritative. navigator.platform is legacy and can flatly
   * contradict the user agent, which is how a Windows visitor was told they
   * were on a Mac; it is used above for the iPad case and nowhere else. */
  const hint = navigator.userAgentData?.platform ?? "";
  if (/Windows/i.test(hint)) return "windows";
  if (/macOS|Mac/i.test(hint)) return "mac";
  if (/Linux|Chrome OS|CrOS/i.test(hint)) return "linux";
  /* Fall back to whole tokens, Windows first: a Windows agent string says
   * "Windows NT" and never "Macintosh", so matching a bare /Mac/ across a
   * concatenated blob is what let the wrong branch win. */
  if (/Windows NT|Win64|Win32|WOW64/i.test(ua)) return "windows";
  if (/Macintosh|Mac OS X/i.test(ua)) return "mac";
  if (/Linux|X11|CrOS/i.test(ua)) return "linux";
  return null;
}

/* Resolve the newest macOS build at run time instead of pinning a version in
 * the source. The pinned URL was already a release out of date -- v0.20.40 in
 * the code while v0.20.41 shipped -- and a hard-coded one goes stale again on
 * every release. The releases repo is public, so the API answers an
 * unauthenticated browser. Until it resolves, and if it never does, the button
 * points at the releases page: always correct, one click less direct. */
function useLatestMacBuild(platform) {
  const [url, setUrl] = useState(null);
  useEffect(() => {
    if (platform !== "mac") return undefined;
    let live = true;
    fetch(RELEASES_API, { headers: { Accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const asset = data?.assets?.find((x) => /arm64\.dmg$/i.test(x.name));
        if (live && asset?.browser_download_url) setUrl(asset.browser_download_url);
      })
      .catch(() => {});
    return () => { live = false; };
  }, [platform]);
  return url;
}

/* User-supplied storage plans. Usage discounts retain the approved metered
 * comparison, but hourly prices are not part of the card presentation. */
const METERED_HOURLY_RATE = 3.5;
const PLANS = [
  {
    name: "Basis", price: "185 kr", per: "/md",
    for: "Til det daglige arbejde.",
    cta: "Download", href: RELEASES_URL,
    includes: [
      "100 GB lagerplads inkluderet",
      "En medarbejder-computer til hver agent over 74 timer",
      "Forbind til computer og mobil",
      "Arbejd i skyen, selvom computeren er slukket",
    ],
  },
  {
    name: "Standard", price: "630 kr", per: "/md", hourlyRate: 2.2,
    for: "Mere lagerplads og ekstra computerbrug.",
    cta: "Download", href: RELEASES_URL,
    includesLabel: "Alt i Basis, plus",
    includes: [
      "250 GB lagerplads inkluderet",
      "Mere end 3,5× ekstra computerbrug",
      "Prioriteret adgang i myldretiden",
    ],
  },
  {
    name: "Dedikeret computer", price: "1.592 kr", per: "/md", hourlyRate: 1.99,
    for: "Din egen computer hele måneden.",
    cta: "Download", href: RELEASES_URL,
    includesLabel: "Alt i Standard, plus",
    includes: [
      "500 GB lagerplads inkluderet",
      "Dedikeret computer hele måneden",
      "Tidlig adgang til nye funktioner",
    ],
  },
];

const APP_DOWNLOAD_URL = RELEASES_URL;

/* The screen is not a still life. An agent drives it: a labelled cursor walks
 * the path a person would — focus card, progress, task row, presence badge —
 * and the UI answers with states it genuinely has (hover, selection, sweep).
 * No number changes: the screen must not claim work it has not done.
 *
 * Coordinates are measured from the live DOM, not written into the keyframes.
 * The screen's interior is fixed-px inside a fluid box, so the same row sits at
 * y=206 at 1440 and y=254 at 390 — hard-coded keyframes drift apart between
 * breakpoints. Web Animations runs on the compositor; the loop is paused while
 * the section is off-screen and never built at all under reduced motion. */
const DRIVE_MS = 20000;
const DRIVE_EASE = "cubic-bezier(.42,0,.18,1)";
/* Travel eases; a result does not. What a click causes should look like it
 * already happened -- fast out of the gate, settling at the end. */
const DRIVE_SNAP = "cubic-bezier(.16,.9,.28,1)";

function useAgentDrive(refs) {
  const { paused } = useMotion();
  const playback = useRef({ animations: [], shown: false, paused: false });
  useEffect(() => {
    const current = playback.current;
    current.paused = paused;
    for (const animation of current.animations) {
      if (paused || !current.shown) animation.pause();
      else animation.play();
    }
  }, [paused]);
  useEffect(() => {
    const { screen, win, cursor, ring, focus, focusRing, sweep, row, live,
            rail1, rail2, menu, cardMore, cardBtn, rowDetail, rowExtra } = refs;
    const host = screen.current;
    if (!host || typeof host.animate !== "function") return undefined;

    const motionOff = window.matchMedia("(prefers-reduced-motion: reduce)");
    let anims = [];
    let shown = false;

    const stop = () => {
      anims.forEach((a) => { a.cancel(); });
      anims = [];
      playback.current.animations = anims;
    };
    /* Held at the first frame -- the cursor is off-screen and invisible there. */
    const hold = () => anims.forEach((a) => { a.pause(); a.currentTime = 0; });
    const start = () => anims.forEach((a) => {
      a.currentTime = 0;
      if (playback.current.paused) a.pause(); else a.play();
    });

    const build = () => {
      stop();
      if (motionOff.matches) return;
      const box = host.getBoundingClientRect();
      if (!box.width || !focus.current) return;
      /* Under this the window is smaller than the cursor is useful on: the
       * skeleton survives narrow widths because it scales, but a 26px figure
       * on a 190px window covers the thing it points at. */
      if (box.width < 300) return;

      /* The miniature's scale factor, read back from the layout rather than
       * from --u: an unregistered custom property computes to its own token
       * stream, so parsing it yields NaN, not pixels. */
      const u = win.current.getBoundingClientRect().width / 554;

      /* A point on a target, in screen-local px. */
      const at = (el, fx, fy) => {
        const r = el.getBoundingClientRect();
        return [r.left - box.left + r.width * fx, r.top - box.top + r.height * fy];
      };
      const to = ([x, y]) => `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      /* Collapsed height is 0, so open heights have to come from a real layout
       * pass rather than from the design numbers. */
      const open = (el, withGap) => {
        el.style.height = "auto";
        if (withGap) el.style.marginTop = `${8 * u}px`;
        return el.getBoundingClientRect().height;
      };
      const shut = (el) => { el.style.height = ""; el.style.marginTop = ""; };

      /* The tip sits on the middle of whatever it is pointing at. The figure
       * trails below-right and will cross a bar or two doing it, which is what
       * a real pointer does -- the earlier rule that kept it in whitespace was
       * written when the mock still had words underneath, and it left the
       * cursor hovering off-centre of everything it touched.
       *
       * Each stop is measured in the state the screen will be in WHEN THE
       * CURSOR GETS THERE, not in its resting state. The card opens on the
       * third click, which pushes its own button and the whole list down; the
       * fourth click adds a row above the row the fifth click lands on. Taking
       * every stop from one resting measurement put the last two clicks
       * 13-18px above the controls they were supposed to hit. */
      const moreH = open(cardMore.current, true);
      const btnStop = at(cardBtn.current, 0.5, 0.5);
      const extraH = open(rowExtra.current);
      const detailH = open(rowDetail.current);
      const rowStop = at(row.current, 0.5, 0.5);
      [cardMore, rowExtra, rowDetail].forEach((r) => { shut(r.current); });

      const stops = {
        enter: [box.width * 0.84, box.height * 1.12],
        rail: at(rail2.current, 0.5, 0.5),
        pill: at(live.current, 0.5, 0.5),
        card: at(focus.current, 0.5, 0.5),
        btn: btnStop,
        row: rowStop,
        leave: [box.width * 0.95, box.height * 1.14],
      };
      const loop = { duration: DRIVE_MS, iterations: Infinity, easing: "linear" };
      const add = (el, frames) => { if (el) anims.push(el.animate(frames, loop)); };

      /* The hand. Dwell beats travel -- a cursor that never rests reads as a
       * screensaver rather than as someone working. */
      add(cursor.current, [
        { offset: 0, transform: to(stops.enter), opacity: 0 },
        { offset: 0.035, transform: to(stops.enter), opacity: 0, easing: DRIVE_EASE },
        { offset: 0.07, opacity: 1 },
        { offset: 0.12, transform: to(stops.rail) },
        { offset: 0.19, transform: to(stops.rail), easing: DRIVE_EASE },
        { offset: 0.25, transform: to(stops.pill) },
        { offset: 0.345, transform: to(stops.pill), easing: DRIVE_EASE },
        { offset: 0.4, transform: to(stops.card) },
        { offset: 0.49, transform: to(stops.card), easing: DRIVE_EASE },
        { offset: 0.545, transform: to(stops.btn) },
        { offset: 0.635, transform: to(stops.btn), easing: DRIVE_EASE },
        { offset: 0.695, transform: to(stops.row) },
        { offset: 0.82, transform: to(stops.row), easing: DRIVE_EASE },
        { offset: 0.875, transform: to(stops.leave), opacity: 1 },
        { offset: 0.905, transform: to(stops.leave), opacity: 0 },
        { offset: 1, transform: to(stops.enter), opacity: 0 },
      ]);

      /* Five clicks, one struck ring each. */
      const CLICKS = [0.145, 0.275, 0.425, 0.57, 0.72];
      const ringFrames = [{ offset: 0, transform: "scale(.2)", opacity: 0 }];
      CLICKS.forEach((c) => {
        ringFrames.push({ offset: c - 0.006, transform: "scale(.2)", opacity: 0 });
        ringFrames.push({ offset: c, transform: "scale(.35)", opacity: 0.6, easing: DRIVE_SNAP });
        ringFrames.push({ offset: c + 0.024, transform: "scale(1.75)", opacity: 0 });
      });
      ringFrames.push({ offset: 1, transform: "scale(.2)", opacity: 0 });
      add(ring.current, ringFrames);

      /* 1. The rail. Clicking a section moves the active mark to it. */
      const INK = getComputedStyle(rail1.current).backgroundColor;
      const IDLE = getComputedStyle(rail2.current).backgroundColor;
      add(rail1.current, [
        { offset: 0, backgroundColor: INK },
        { offset: 0.145, backgroundColor: INK },
        { offset: 0.154, backgroundColor: IDLE },
        { offset: 0.93, backgroundColor: IDLE },
        { offset: 0.965, backgroundColor: INK },
        { offset: 1, backgroundColor: INK },
      ]);
      add(rail2.current, [
        { offset: 0, backgroundColor: IDLE },
        { offset: 0.145, backgroundColor: IDLE },
        { offset: 0.154, backgroundColor: INK },
        { offset: 0.93, backgroundColor: INK },
        { offset: 0.965, backgroundColor: IDLE },
        { offset: 1, backgroundColor: IDLE },
      ]);

      /* 2. The ghost button opens a panel, and closes it before the cursor
       * moves on -- a menu left hanging reads as a stuck state. */
      add(live.current, [
        { offset: 0, transform: "scale(1)" },
        { offset: 0.272, transform: "scale(1)" },
        { offset: 0.278, transform: "scale(.95)" },
        { offset: 0.296, transform: "scale(1)" },
        { offset: 1, transform: "scale(1)" },
      ]);
      add(menu.current, [
        { offset: 0, opacity: 0, transform: `translateY(${-4 * u}px) scale(.96)` },
        { offset: 0.274, opacity: 0, transform: `translateY(${-4 * u}px) scale(.96)`, easing: DRIVE_SNAP },
        { offset: 0.288, opacity: 1, transform: "translateY(0) scale(1)" },
        { offset: 0.352, opacity: 1, transform: "translateY(0) scale(1)", easing: DRIVE_SNAP },
        { offset: 0.368, opacity: 0, transform: `translateY(${-4 * u}px) scale(.96)` },
        { offset: 1, opacity: 0, transform: `translateY(${-4 * u}px) scale(.96)` },
      ]);

      /* 3. The card takes selection and grows two more lines. */
      add(focusRing.current, [
        { offset: 0, opacity: 0 },
        { offset: 0.423, opacity: 0 },
        { offset: 0.433, opacity: 1 },
        { offset: 0.92, opacity: 1 },
        { offset: 0.955, opacity: 0 },
        { offset: 1, opacity: 0 },
      ]);
      add(cardMore.current, [
        { offset: 0, height: "0px", marginTop: "0px", opacity: 0 },
        { offset: 0.425, height: "0px", marginTop: "0px", opacity: 0, easing: DRIVE_SNAP },
        { offset: 0.444, height: `${moreH}px`, marginTop: `${8 * u}px`, opacity: 1 },
        { offset: 0.92, height: `${moreH}px`, marginTop: `${8 * u}px`, opacity: 1, easing: DRIVE_EASE },
        { offset: 0.965, height: "0px", marginTop: "0px", opacity: 0 },
        { offset: 1, height: "0px", marginTop: "0px", opacity: 0 },
      ]);
      add(sweep.current, [
        { offset: 0, transform: "translateX(-110%)", opacity: 0 },
        { offset: 0.44, transform: "translateX(-110%)", opacity: 0 },
        { offset: 0.46, opacity: 1 },
        { offset: 0.53, transform: "translateX(240%)", opacity: 1 },
        { offset: 0.55, transform: "translateX(240%)", opacity: 0 },
        { offset: 1, transform: "translateX(-110%)", opacity: 0 },
      ]);

      /* 4. The card's button puts another item in the list. */
      add(cardBtn.current, [
        { offset: 0, transform: "scale(1)" },
        { offset: 0.567, transform: "scale(1)" },
        { offset: 0.573, transform: "scale(.94)" },
        { offset: 0.591, transform: "scale(1)" },
        { offset: 1, transform: "scale(1)" },
      ]);
      add(rowExtra.current, [
        { offset: 0, height: "0px", opacity: 0 },
        { offset: 0.57, height: "0px", opacity: 0, easing: DRIVE_SNAP },
        { offset: 0.589, height: `${extraH}px`, opacity: 1 },
        { offset: 0.92, height: `${extraH}px`, opacity: 1, easing: DRIVE_EASE },
        { offset: 0.965, height: "0px", opacity: 0 },
        { offset: 1, height: "0px", opacity: 0 },
      ]);

      /* 5. A row opens to show what is under it. */
      add(row.current, [
        { offset: 0, backgroundColor: "rgba(45,111,242,0)" },
        { offset: 0.688, backgroundColor: "rgba(45,111,242,0)" },
        { offset: 0.702, backgroundColor: "rgba(45,111,242,.07)" },
        { offset: 0.92, backgroundColor: "rgba(45,111,242,.07)" },
        { offset: 0.955, backgroundColor: "rgba(45,111,242,0)" },
        { offset: 1, backgroundColor: "rgba(45,111,242,0)" },
      ]);
      add(rowDetail.current, [
        { offset: 0, height: "0px", opacity: 0 },
        { offset: 0.72, height: "0px", opacity: 0, easing: DRIVE_SNAP },
        { offset: 0.739, height: `${detailH}px`, opacity: 1 },
        { offset: 0.92, height: `${detailH}px`, opacity: 1, easing: DRIVE_EASE },
        { offset: 0.965, height: "0px", opacity: 0 },
        { offset: 1, height: "0px", opacity: 0 },
      ]);

      /* Lockstep: one shared start time, so a dropped frame in one animation
       * cannot slide a click away from the thing it lands on. */
      const t0 = document.timeline.currentTime;
      anims.forEach((a) => { a.startTime = t0; });
      if (shown) start(); else hold();
    };

    build();

    /* The loop begins when the section is actually looked at, and begins at the
     * beginning. Left running from page load it would be most of the way
     * through by the time anyone scrolled down -- they would arrive to a
     * half-open card and a cursor already leaving. Resuming where it paused has
     * the same problem, so re-entering rewinds.
     *
     * The band, rather than a ratio: an element taller than the shrunken root
     * can never reach a threshold like 0.4, and this mock's height varies with
     * the viewport. Trimming the root to the middle of the screen fires when
     * the display has genuinely been scrolled to, at any size. */
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === shown) return;
      shown = e.isIntersecting;
      playback.current.shown = shown;
      if (shown) start(); else hold();
    }, { threshold: 0, rootMargin: "-12% 0px -25% 0px" });
    seen.observe(host);

    /* Re-measure on resize: the targets move between breakpoints. */
    let pending = 0;
    const remeasure = new ResizeObserver(() => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(build);
    });
    remeasure.observe(host);
    motionOff.addEventListener("change", build);

    return () => {
      cancelAnimationFrame(pending);
      motionOff.removeEventListener("change", build);
      remeasure.disconnect();
      seen.disconnect();
      playback.current.shown = false;
      stop();
    };
  }, [refs]);
  return undefined;
}

function CompanyComputer() {
  const refs = useRef({
    screen: { current: null }, win: { current: null }, cursor: { current: null }, ring: { current: null },
    focus: { current: null }, focusRing: { current: null }, prog: { current: null },
    sweep: { current: null }, row: { current: null }, live: { current: null },
    rail1: { current: null }, rail2: { current: null }, menu: { current: null },
    cardMore: { current: null }, cardBtn: { current: null },
    rowDetail: { current: null }, rowExtra: { current: null },
  }).current;
  useAgentDrive(refs);

  return (
    <figure className="compute-stage" aria-label={`En ${NAME}-computer i skyen med agenter omkring sig`}>
      <AgentAvatar name="flame" size={68} className="compute-agent compute-agent--top" />
      <AgentAvatar name="crown" size={88} className="compute-agent compute-agent--left" />
      <AgentAvatar name="heart" size={84} className="compute-agent compute-agent--right" />

      <div className="cloud-computer">
        <div className="cloud-computer__frame">
          <div className="computer-owner"><AgentAvatar name="flame" size={37} /><span className="computer-owner__identity"><strong>Markedsanalytiker</strong><small>Computer</small></span><span className="computer-owner__live">Produktvisning</span></div>
          {/* The display. The wallpaper is the surface; the window sits inset on
              it, so this reads as a machine with a desktop rather than as a
              screenshot cropped to its own content. */}
          <div className="cloud-computer__screen" aria-hidden="true" ref={(n) => { refs.screen.current = n; }}>
            <div className="cloud-desk">
              <div className="cloud-win" ref={(n) => { refs.win.current = n; }}>
                <header className="cloud-win__bar">
                  <span className="cloud-win__lights" aria-hidden="true"><i /><i /><i /></span>
                  <span className="sk sk--title" />
                </header>

                <div className="cloud-win__body">
                  <aside className="cloud-win__rail">
                    <span className="cloud-win__mark" />
                    <i className="is-active" ref={(n) => { refs.rail1.current = n; }} />
                    <i ref={(n) => { refs.rail2.current = n; }} />
                    <i /><i />
                  </aside>

                  <div className="cloud-win__main">
                    <div className="cloud-win__head">
                      <span className="sk__stack">
                        <span className="sk sk--eyebrow" />
                        <span className="sk sk--heading" />
                      </span>
                      <span className="cloud-btn cloud-btn--ghost" ref={(n) => { refs.live.current = n; }} />
                    </div>
                    {/* Opened by the second click, closed before the cursor leaves. */}
                    <span className="cloud-menu" aria-hidden="true" ref={(n) => { refs.menu.current = n; }}>
                      <i /><i /><i />
                    </span>

                    <section className="cloud-card" ref={(n) => { refs.focus.current = n; }}>
                      <span className="cloud-card__ring" aria-hidden="true" ref={(n) => { refs.focusRing.current = n; }} />
                      <span className="sk sk--eyebrow" />
                      <span className="sk sk--cardline" />
                      <span className="sk sk--cardline sk--short" />
                      <span className="cloud-progress" ref={(n) => { refs.prog.current = n; }}>
                        <i><b className="cloud-progress__sweep" ref={(n) => { refs.sweep.current = n; }} /></i>
                      </span>
                      {/* Revealed by the click on the card. */}
                      <span className="cloud-card__more" ref={(n) => { refs.cardMore.current = n; }}>
                        <i /><i />
                      </span>
                      <span className="cloud-card__act">
                        <span className="cloud-btn cloud-btn--solid" ref={(n) => { refs.cardBtn.current = n; }} />
                      </span>
                    </section>

                    <ul className="cloud-rows">
                      {/* Added by the click on the card's button. New work lands at
                          the top of the list -- and the tail is precisely where the
                          window's edge clips, so an item appended there would be
                          added somewhere nobody can see it happen. */}
                      <li className="cloud-rowextra" ref={(n) => { refs.rowExtra.current = n; }}><i className="cloud-dot cloud-dot--violet" /><span className="sk sk--name" /><span className="sk sk--task sk--task-f" /><span className="sk sk--state" /></li>
                      <li ref={(n) => { refs.row.current = n; }}>
                        <i className="cloud-dot cloud-dot--emerald" /><span className="sk sk--name" /><span className="sk sk--task" /><span className="sk sk--state" />
                      </li>
                      <li className="cloud-rowdetail" ref={(n) => { refs.rowDetail.current = n; }}><span /><i /><i /></li>
                      <li><i className="cloud-dot cloud-dot--orange" /><span className="sk sk--name" /><span className="sk sk--task sk--task-b" /><span className="sk sk--state" /></li>
                      <li><i className="cloud-dot cloud-dot--teal" /><span className="sk sk--name" /><span className="sk sk--task sk--task-c" /><span className="sk sk--state" /></li>
                      <li><i className="cloud-dot cloud-dot--emerald" /><span className="sk sk--name" /><span className="sk sk--task sk--task-e" /><span className="sk sk--state" /></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Whose hand this is. The figure identifies the agent the way a
                shared document shows you whose pointer you are watching -- a
                name would be one more specific string on a screen that is
                deliberately unreadable. */}
            <span className="drive" aria-hidden="true" ref={(n) => { refs.cursor.current = n; }}>
              <span className="drive__ring" ref={(n) => { refs.ring.current = n; }} />
              <svg className="drive__arrow" viewBox="0 0 12 17" fill="none" aria-hidden="true">
                <path d="M1 1.2 10.6 10.2 6.2 10.6 8.7 15.2 6.6 16.2 4.2 11.6 1 14.5Z"
                      fill="#ff2994" stroke="#ffffff" strokeWidth="1.35" strokeLinejoin="round" />
              </svg>
              <span className="drive__who">
                <AgentAvatar name="flame" size={26} />
              </span>
            </span>
          </div>
        </div>
      </div>
    </figure>
  );
}

/* The Apple and Windows marks, drawn rather than borrowed: the icon set's
 * AppleLogo is a stylised apple whose leaf floats free of the body, which at
 * 19px reads as an unrecognisable blob rather than the mark people expect on
 * a download button. Linux keeps the set's penguin, which is correct. */
function PlatformIcon({ platform }) {
  if (platform === "linux") return <LinuxLogo size={20} weight="fill" aria-hidden="true" />;
  const paths = platform === "mac"
    ? ["M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09Z",
       "M15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701Z"]
    : ["M3 5.4 10.2 4.4v6.9H3V5.4Z", "M11.4 4.24 21 3v8.3h-9.6V4.24Z",
       "M3 12.5h7.2v6.9L3 18.4v-5.9Z", "M11.4 12.5H21V21l-9.6-1.3v-7.2Z"];
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      {paths.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

/* The same button in the hero and the close, so the visitor meets one control
 * twice rather than two that almost match. */
function DownloadButton({ platform, className }) {
  const build = platform ? PLATFORMS[platform] : null;
  const macUrl = useLatestMacBuild(platform);
  const direct = platform === "mac" ? macUrl : null;
  /* Name an operating system only when the file for it exists. Saying
   * "Download til Windows" and then handing over a page of macOS builds is the
   * same false promise as handing over the dmg itself. */
  const label = !build ? "Download"
    : platform === "handheld" ? "Download til computer"
    : build.ships ? `Download til ${build.label}`
    : "Download";
  return (
    <a className={className} href={direct ?? RELEASES_URL} download={direct ? true : undefined}>
      {build?.desktop ? <PlatformIcon platform={platform} /> : null}
      {label}
    </a>
  );
}

function App() {
  const [selectedWorker, setSelectedWorker] = useState("product");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [filmOpen, setFilmOpen] = useState(false);
  const filmTrigger = useRef(null);
  function showFilm(event) {
    filmTrigger.current = event.currentTarget;
    setFilmOpen(true);
  }
  const [platform, setPlatform] = useState(null);
  useEffect(() => { setPlatform(detectPlatform()); }, []);
  /* The header stays. It draws its hairline only once the page has moved, so
   * the opening reads as one white sheet and the bar appears when it is needed. */
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useReveal();
  function navigateToProduct(event) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    setMobileNavOpen(false);
  }
  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") setMobileNavOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);



  return (
    <MotionProvider>
    <div className="site v24-site">
      <a className="skip-link" href="#product" onClick={navigateToProduct}>Spring til produktet</a>
      <header className="site-header" id="top" data-scrolled={scrolled ? "true" : "false"}>
        <div className="site-header__inner">
        <BrandLockup label={`${NAME} home`} wordmarkOnly />
        <nav className="desktop-nav" aria-label="Primær navigation"><a href="#product" onClick={navigateToProduct}>Produkt</a><a href="#jobs">Agenter</a><a href="#priser">Priser</a><a href="#faq">FAQ</a></nav>
        <a className="download-link" href={APP_DOWNLOAD_URL} download title={`Download ${NAME}`}>Download</a>
        <button className="mobile-nav-button" type="button" aria-label={mobileNavOpen ? "Luk navigation" : "Åbn navigation"} title={mobileNavOpen ? "Luk navigation" : "Åbn navigation"} aria-expanded={mobileNavOpen} aria-controls="mobile-navigation" onClick={() => setMobileNavOpen((open) => !open)}>{mobileNavOpen ? <X size={24} /> : <List size={24} />}</button>
        {mobileNavOpen ? (
          <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobil navigation">
            <a href="#product" onClick={navigateToProduct}>Produkt</a><a href="#jobs" onClick={() => setMobileNavOpen(false)}>Agenter</a><a href="#compute" onClick={() => setMobileNavOpen(false)}>Computere</a><a href="#priser" onClick={() => setMobileNavOpen(false)}>Priser</a><a href="#faq" onClick={() => setMobileNavOpen(false)}>FAQ</a>
            <a href={APP_DOWNLOAD_URL} download onClick={() => setMobileNavOpen(false)}>Download</a>
          </nav>
        ) : null}
        </div>
      </header>

      <main>
        <MotionHero>
          <DownloadButton platform={platform} className="hero-cta__primary" />
          <button className="hero-cta__film" type="button" onClick={showFilm}><Play size={15} weight="fill" aria-hidden="true" />Se traileren<span>60 sek</span></button>
          <p className="hero-meta">Prøv gratis · Ingen binding · Maskiner i Danmark</p>
        </MotionHero>
        <section className="product-section motion-product" id="product" tabIndex={-1} aria-label="Virksomhedens arbejdsrum">
          <div className="section-inner">
            <div className="shell-wrap">
              <ProductPreview selectedWorker={selectedWorker} onSelectWorker={setSelectedWorker} onPlayFilm={showFilm} />
            </div>
          </div>
        </section>

        <Jobs />

        <div className="feature-field">
        <section className="friends-section" id="friends" aria-labelledby="friends-title">
          <div className="section-inner friends-layout" data-reveal="">
            <div className="friends-copy">
              <p className="p-eyebrow">Mennesker</p>
              <h2 id="friends-title">Byg<br />med venner</h2>
              <p className="friends-lead">Inviter dem, du bygger med. Alle åbner det samme arbejdsrum og ser de samme agenter og det samme arbejde.</p>
            </div>

            <div className="friends-card">
              <div className="friends-card__top">
                <strong>Logo Land ApS</strong>
                <small>Eksempel på et team</small>
              </div>
              <ul className="friends-people">
                {friends.map((friend) => (
                  <li key={friend.name}>
                    <PersonAvatar name={friend.name} photo={friend.photo} size={63} />
                    <span><strong>{friend.name}</strong></span>
                  </li>
                ))}
                <li className="friends-invite">
                  <span className="friends-avatar friends-avatar--empty" aria-hidden="true"><Plus size={24} /></span>
                  <span><strong>Inviter en ven</strong></span>
                </li>
              </ul>
              <div className="friends-staff">
                <span className="friends-staff__label">Agenter i arbejde</span>
                <span className="friends-staff__row">
                  {sharedStaff.map((member) => (
                    <AgentAvatar key={member.name} name={member.name} size={70} />
                  ))}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="compute-section" id="compute" aria-labelledby="compute-title">
          <div className="section-inner compute-layout">
            <div className="compute-copy" data-reveal="">
              <p className="p-eyebrow">Computere</p>
              <h2 id="compute-title">Agent<br />computere</h2>
              <strong className="compute-copy__lead">Hver agent får sin egen.</strong>
              <p className="compute-lead">Agenten logger ind i jeres programmer og arbejder, som en medarbejder ville — på en maskine i Danmark, der kører videre, når din egen er slukket.</p>
              <ul className="compute-facts">
                <li><Check size={15} weight="bold" aria-hidden="true" /><span>Arbejder i skyen, selvom din computer er slukket</span></li>
                <li><Check size={15} weight="bold" aria-hidden="true" /><span>Følg med fra computer og mobil</span></li>
                <li><Check size={15} weight="bold" aria-hidden="true" /><span>Maskiner i Danmark</span></li>
              </ul>
              <a className="compute-cta" href={APP_DOWNLOAD_URL} download>Download</a>
            </div>

            <CompanyComputer />
          </div>
        </section>

        <section className="vault-section" id="company-file" aria-labelledby="vault-title">
          <div className="section-inner">
            <div className="vault-heading" data-reveal="">
              <p className="p-eyebrow">Virksomhedsfilen</p>
              <h2 id="vault-title">Hele din virksomhed ét sted.</h2>
              <p>Én delt fil i skyen. Åbn den hvor som helst — alle, du har inviteret, åbner præcis den samme.</p>
            </div>

            <div className="vault-card">
              <header className="vault-card__top">
                <AgentAvatar name="crown" size={52} />
                <div className="vault-card__id">
                  <strong>Logo Land ApS</strong>
                  <small>{DOMAINS.cloud} · Danmark, EU</small>
                </div>
              </header>

              <div className="vault-grid">
                <article className="vault-tile">
                  <span className="vault-tile__label">Agenter</span>
                  <strong>7</strong>
                  <span className="vault-tile__art vault-tile__art--staff">
                    {sharedStaff.map((member) => (
                      <AgentAvatar key={member.name} name={member.name} size={38} />
                    ))}
                  </span>
                </article>

                <article className="vault-tile">
                  <span className="vault-tile__label">Lager</span>
                  <strong>43,3 GB</strong>
                  <span className="vault-tile__art vault-tile__art--memory"><i /><i /><i /><i /></span>
                </article>

                <article className="vault-tile">
                  <span className="vault-tile__label">Arbejde</span>
                  <strong>4 opgaver</strong>
                  {/* One track per opgave, fills from the shell's own progress:
                    * 76 og 58 i gang, to færdige. */}
                  <span className="vault-tile__art vault-tile__art--work">
                    <i style={{ "--w": "76%" }} className="is-live" />
                    <i style={{ "--w": "100%" }} />
                    <i style={{ "--w": "58%" }} className="is-live" />
                    <i style={{ "--w": "100%" }} />
                  </span>
                </article>

                <article className="vault-tile">
                  <span className="vault-tile__label">Holdet</span>
                  <strong>2</strong>
                  <span className="vault-tile__art vault-tile__art--people">
                    {friends.map((friend) => (
                      <PersonAvatar key={friend.name} name={friend.name} photo={friend.photo} size={38} />
                    ))}
                  </span>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* User-supplied plans; badges describe usage discounts, not a
          * discount on the monthly subscription that also includes storage. */}
        <section className="price-section" id="priser" aria-labelledby="price-title">
          <div className="section-inner">
            <div className="price-head" data-reveal="">
              <p className="p-eyebrow">Priser</p>
              <h2 id="price-title">Betal for computertimer.</h2>
              <p>Ikke per agent. Vælg den plan, der passer til, hvor meget dine agenter skal arbejde.</p>
              <p className="price-trial"><span>Prøv gratis</span> på alle planer — intet betalingskort</p>
            </div>
            <div className="price-grid">
              {PLANS.map((plan) => (
                <article className="plan" key={plan.name}>
                  <div className="plan__summary">
                    <h3 className="plan__name">{plan.name}</h3>
                    {plan.hourlyRate != null && (
                      <p className="plan__badge">Ca. {Math.round((1 - plan.hourlyRate / METERED_HOURLY_RATE) * 100)}% rabat på forbrug</p>
                    )}
                    <p className="plan__price"><strong>{plan.price}</strong>{plan.per ? <span>{plan.per}</span> : null}</p>
                    <p className="plan__for">{plan.for}</p>
                  </div>
                  <a className="plan__cta" href={plan.href} download>{plan.cta}</a>
                  <div className="plan__features">
                    {plan.includesLabel ? <p className="plan__inclabel">{plan.includesLabel}</p> : null}
                    <ul className="plan__list">
                      {plan.includes.map((line) => (
                        <li key={line}><Check size={15} weight="bold" aria-hidden="true" /><span>{line}</span></li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <p className="price-note">Priser er ekskl. moms. Alle planer kører på maskiner i Danmark.</p>
          </div>
        </section>

        <Faq />

        {/* The close. The only place the page allows itself to encourage: a
          * short promise, the same button as the hero, and the three things a
          * Dane actually wants to hear before downloading anything. */}
        <section className="close-section" aria-labelledby="close-title">
          <div className="close-inner" data-reveal="">
            <h2 id="close-title">Byg med AI idag</h2>
            <p className="close-lead">
              Hent {NAME}, beskriv forretningen med én sætning, og se dit hold gå i gang.
              Du behøver ikke vide, hvordan man starter et selskab — det er hele pointen.
            </p>
            <div className="close-cta">
              <DownloadButton platform={platform} className="hero-cta__primary" />
            </div>
            <ul className="close-facts">
              <li>Prøv gratis</li>
              <li>Ingen binding</li>
              <li>Maskiner i Danmark</li>
            </ul>
          </div>
        </section>
        </div>

      </main>

      <footer className="site-footer">
        <div className="section-inner footer-layout">
          <div className="footer-brand">
            <BrandLockup label={`${NAME} home`} surface="dark" className="brand-mark--footer" />
            <p>AI-agenter, der bygger og driver din virksomhed. Maskiner i Danmark.</p>
          </div>
          <nav className="footer-nav" aria-label="Sidefod">
            <a href="#product" onClick={navigateToProduct}>Produkt</a><a href="#jobs">Agenter</a><a href="#compute">Computere</a><a href="#company-file">Virksomhedsfilen</a><a href="#priser">Priser</a><a href="#faq">FAQ</a>
          </nav>
          <div className="footer-get">
            <a className="footer-download" href={APP_DOWNLOAD_URL} download>Download</a>
            <button type="button" className="footer-film" onClick={showFilm}><Play size={13} weight="fill" aria-hidden="true" />Se traileren</button>
          </div>
          <span>© {YEAR} {NAME} · København</span>
        </div>
      </footer>
      {filmOpen ? <ProductFilm onClose={() => setFilmOpen(false)} returnFocusTo={filmTrigger.current} /> : null}
    </div>
    </MotionProvider>
  );
}

export { App };
