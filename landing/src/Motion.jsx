import { createContext, useContext, useEffect, useRef, useState } from "react";

const MotionContext = createContext(null);
const HERO_DURATION = 23000;
const HERO_TYPING_TRANSITION = 620;

export function useMotion() {
  const motion = useContext(MotionContext);
  if (!motion) throw new Error("Motion controls require MotionProvider.");
  return motion;
}

export function MotionProvider({ children }) {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    change();
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    window.QORPERA_AVATARS.setPaused(reduced);
    document.documentElement.dataset.motionPaused = String(reduced);
    return () => {
      window.QORPERA_AVATARS.setPaused(false);
      delete document.documentElement.dataset.motionPaused;
    };
  }, [reduced]);
  return (
    <MotionContext.Provider value={{ paused: reduced, reduced }}>
      {children}
    </MotionContext.Provider>
  );
}

/* Retain the approved scene timing; stop its clock offscreen, in hidden tabs,
 * and when the visitor requests reduced motion. */
function useSceneClock(host, duration) {
  const { reduced } = useMotion();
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
  const running = visible && pageVisible && !reduced;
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

/* The Co-Founder in the hero: the vector crown from the visual workspace,
 * built from its traced outline and driven by the shared rig with the
 * resting gaze (eyes on the workspace below it) and the writing form. */
function VectorCrown({ state }) {
  const host = useRef(null);
  const rig = useRef(null);
  useEffect(() => {
    const figures = window.QORPERA_VECTOR_FIGURES;
    const rigs = window.QORPERA_VECTOR_RIG;
    const baked = window.QORPERA_VECTOR_BAKED?.figures?.crown;
    const element = host.current;
    if (!figures || !rigs || !baked || !element) return undefined;
    const built = figures.build("crown", baked, { color: "#fcb51b" });
    element.replaceChildren(built);
    rig.current = rigs.mount(built, { state, size: 620, interactive: false, gaze: "screen" });
    return () => { rig.current?.dispose(); rig.current = null; element.replaceChildren(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { rig.current?.update({ state }); }, [state]);
  return <span ref={host} className="native-avatar hero-crown hero-crown--vector" aria-hidden="true" />;
}

export function MotionHero({ children }) {
  const host = useRef(null);
  const { reduced } = useMotion();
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
            <VectorCrown state={phase === "writing" ? "writing" : "working"} />
          </div>
        </div>
      </div>
    </section>
  );
}
