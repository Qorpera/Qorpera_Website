/* Qorpera's cast on the website.
 *
 * The characters are the seven approved avatars rebuilt as vectors in the
 * visual workspace (Qorpera_Base-step2/.artifacts/qorpera-avatar-assets,
 * "Vector design"): outlines traced from the approved renders, one form
 * gradient, a soft occlusion, one highlight, and a structural detail only
 * where the character prompts allow (the planet's ring, the acorn's cap).
 * The build and rig ship as the same scripts the workspace uses —
 * public/avatars/vector-figures.js and vector-rig.js — with the traced
 * outlines baked into vector-baked.js, so the site never traces anything.
 *
 * The rig drives the product's own motion model: body rhythm, reading
 * gaze, blinks, hover, the writing form, plus each figure's part motion
 * (tongues, hem, points, lobes, ring, cap) and pointer gaze when
 * interactive. This wrapper adds only what the marketing stage needs: a
 * drop-in landing with dust (`enter`) and a hop on click. */

import { useEffect, useRef, useState } from "react";
import "./characters.css";

/* The site's V24 palette for the figures it shows (the room uses the
 * roster's original shades; the recipe recolours from any base). */
const COLORS = {
  crown: "#fcb51b",
  rocket: "#fa6e2d",
  flame: "#ff2994",
  acorn: "#87674c",
  planet: "#02bfb3",
  heart: "#fb672a",
  ghost: "#312f2e",
};

export const CHARACTER_IDS = Object.keys(COLORS);

export function Character({
  figure = "crown",
  size = 48,
  state = "working",
  interactive = false,
  enter = false,
  motion = 1,
  className = "",
  label,
}) {
  const liftRef = useRef(null);
  const rigRef = useRef(null);
  const mounted = useRef(false);
  const [entering, setEntering] = useState(enter);
  const [jumping, setJumping] = useState(false);

  /* Build once per figure; the rig lives as long as the figure does. */
  useEffect(() => {
    const figures = window.QORPERA_VECTOR_FIGURES;
    const rig = window.QORPERA_VECTOR_RIG;
    const baked = window.QORPERA_VECTOR_BAKED?.figures?.[figure];
    const lift = liftRef.current;
    if (!figures || !rig || !baked || !lift) return undefined;
    const host = figures.build(figure, baked, { color: COLORS[figure] });
    lift.replaceChildren(host);
    rigRef.current = rig.mount(host, { state, size, interactive, motion });
    mounted.current = true;
    return () => {
      rigRef.current?.dispose();
      rigRef.current = null;
      mounted.current = false;
      lift.replaceChildren();
    };
    // The first mount reads every prop; later prop changes go through update.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [figure]);

  useEffect(() => {
    if (!mounted.current || !rigRef.current) return;
    rigRef.current.update({ state, size, interactive, motion });
  }, [state, size, interactive, motion]);

  const classes = [
    "ch", `ch--${figure}`, `ch--${state}`,
    size < 48 ? "ch--small" : "",
    interactive ? "ch--interactive" : "",
    entering ? "ch--enter" : "",
    jumping ? "ch--jump" : "",
    className,
  ].filter(Boolean).join(" ");

  const onAnimationEnd = (event) => {
    if (event.target !== event.currentTarget) return;
    if (event.animationName === "ch-drop") setEntering(false);
    if (event.animationName === "ch-jump") setJumping(false);
  };

  return (
    <span
      className={classes}
      style={{ "--ch-size": `${size}px` }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
      onClick={interactive ? () => { if (!jumping) setJumping(true); } : undefined}
    >
      <span className="ch__shadow" />
      <span className="ch__dust"><i /><i /><i /></span>
      <span className="ch__lift" ref={liftRef} onAnimationEnd={onAnimationEnd} />
    </span>
  );
}
