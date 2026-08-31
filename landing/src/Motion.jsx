import { Pause, Play } from "@phosphor-icons/react";
import { createContext, useContext, useEffect, useId, useRef, useState } from "react";

const MotionContext = createContext(null);
const HERO_DURATION = 23000;
const HERO_TYPING_TRANSITION = 620;
const HERO_ARTWORK = { src: "/avatars/crown-hero-hires.png", eyeFree: true };

export function useMotion() {
  const motion = useContext(MotionContext);
  if (!motion) throw new Error("Motion controls require MotionProvider.");
  return motion;
}

export function MotionProvider({ children }) {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    change();
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    window.QORPERA_AVATARS.setPaused(paused || reduced);
    document.documentElement.dataset.motionPaused = String(paused || reduced);
    return () => {
      window.QORPERA_AVATARS.setPaused(false);
      delete document.documentElement.dataset.motionPaused;
    };
  }, [paused, reduced]);
  return (
    <MotionContext.Provider value={{ paused, setPaused, reduced }}>
      {children}
    </MotionContext.Provider>
  );
}

/* Retain the approved scene timing; stop its clock offscreen, in hidden tabs,
 * when paused, and when the visitor requests reduced motion. */
function useSceneClock(host, duration) {
  const { paused, reduced } = useMotion();
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const playhead = useRef(0);
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const element = host.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "-6% 0px -8% 0px" });
    observer.observe(element);
    const onVisibility = () => setPageVisible(!document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", onVisibility); };
  }, [host]);
  const running = visible && pageVisible && !paused && !reduced;
  useEffect(() => {
    if (!running) return undefined;
    let frame = 0;
    let previous = null;
    let painted = 0;
    const tick = (now) => {
      if (previous !== null) playhead.current = (playhead.current + now - previous) % duration;
      previous = now;
      if (now - painted >= 70) { setElapsed(playhead.current); painted = now; }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [running, duration]);
  return elapsed;
}

function NativeAvatar({ state }) {
  const host = useRef(null);
  const key = useId();
  useEffect(() => {
    const element = host.current;
    const api = window.QORPERA_AVATARS;
    api.mount(element, { key, figure: "crown", color: "#fcb51b", name: "Co-Founder" }, {
      hover: false, bodyMotion: false, surface: "light", artwork: HERO_ARTWORK,
      gaze: "screen", typingDuration: HERO_TYPING_TRANSITION,
    });
    return () => api.dispose(element);
  }, [key]);
  useEffect(() => { window.QORPERA_AVATARS.update(key, { requestedState: state }); }, [key, state]);
  return <span ref={host} className="native-avatar hero-crown" aria-hidden="true" />;
}

export function MotionHero({ children }) {
  const host = useRef(null);
  const { paused, setPaused, reduced } = useMotion();
  const elapsed = useSceneClock(host, HERO_DURATION);
  const phase = reduced || elapsed < 8600 ? "working"
    : elapsed < 11800 ? "writing"
      : elapsed < 11800 + HERO_TYPING_TRANSITION ? "returning" : "working";
  return (
    <section className="motion-hero" aria-labelledby="hero-title" ref={host} data-phase={phase}>
      <div className="motion-hero__inner">
        <div className="motion-hero__copy">
          <h1 id="hero-title">Start din<br />virksomhed</h1>
          <p>AI-agenter, der bygger og driver din virksomhed.</p>
          <div className="hero-cta">{children}</div>
        </div>
        <div className="motion-hero__character">
          <p className="motion-sr-only">Co-Founder ser ned på arbejdsrummet, skriver og vender tilbage til arbejdet.</p>
          <div className="motion-hero__artwork">
            <NativeAvatar state={phase === "writing" ? "writing" : "working"} />
          </div>
          {!reduced ? (
            <button
              className="motion-hero__toggle"
              type="button"
              aria-label={paused ? "Afspil animationer" : "Pause animationer"}
              title={paused ? "Afspil animationer" : "Pause animationer"}
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? <Play size={17} weight="fill" aria-hidden="true" /> : <Pause size={17} weight="fill" aria-hidden="true" />}
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
