/* The Qorpera staff characters.
 *
 * Same eyeless silhouettes the desktop app ships, tinted with a CSS mask so any
 * brand colour works from one asset, and given the app's eye geometry so a
 * character on the site is recognisably the same character in the product.
 */

import { CREATURE_EYES as EYES, CREATURE_IDS } from "./creature-data.js";

/* Light bodies need dark eyes to stay readable. */
const DARK_EYE_TINTS = new Set(["lime", "mint", "paper", "white", "amber"]);

import { CREATURE_BOUNDS } from "./creature-bounds.js";

function Creature({
  name,
  tint = "ink",
  size = 48,
  state = "idle",
  delay = 0,
  gazeX = 0,
  gazeY = 0,
  stare = false,
  className = "",
  style,
  /* `onLedge` plants the character's feet on the surface underneath it rather
   * than letting its transparent padding hover it above the edge, and draws a
   * contact shadow. Never use filter: drop-shadow here -- the mask clips it
   * away and renders nothing. */
  onLedge = false,
}) {
  const base = EYES[name] ?? EYES.pebble;
  /* `gaze` slides both pupils toward whatever the character is watching, and
   * `stare` widens them and stretches the blink cycle so the look holds. */
  const grow = stare ? 1.22 : 1;
  /* Fraction of the box that sits below the drawn art. Nudging the character
   * down by it lands the feet on the edge the box is resting on. */
  const footRoom = onLedge ? 1 - (CREATURE_BOUNDS[name]?.bottom ?? 1) : 0;
  const eyes = {
    ...base,
    x1: base.x1 + gazeX,
    y1: base.y1 + gazeY,
    x2: base.x2 + gazeX,
    y2: base.y2 + gazeY,
    w: base.w * grow,
    h: base.h * grow,
  };
  return (
    <span
      className={`creature creature--${state}${onLedge ? " creature--onledge" : ""}${className ? ` ${className}` : ""}`}
      data-creature={name}
      data-tint={tint}
      aria-hidden="true"
      style={{
        "--creature-art": `url(/creatures/${name}.png)`,
        "--creature-delay": `${delay}s`,
        "--blink-cycle": stare ? "11s" : "6.4s",
        "--eye-one-x": `${eyes.x1}%`,
        "--eye-one-y": `${eyes.y1}%`,
        "--eye-two-x": `${eyes.x2}%`,
        "--eye-two-y": `${eyes.y2}%`,
        "--eye-one-r": `${eyes.r1}deg`,
        "--eye-two-r": `${eyes.r2}deg`,
        "--eye-w": `${eyes.w}%`,
        "--eye-h": `${eyes.h}%`,
        "--eye-color": DARK_EYE_TINTS.has(tint) ? "var(--ink)" : "#fff",
        width: size ? `${size}px` : undefined,
        height: size ? `${size}px` : undefined,
        /* Push the box down by its own dead space so the art lands on the edge. */
        marginBottom: onLedge ? `${-footRoom * size}px` : undefined,
        "--contact-width": onLedge ? `${size * 0.52}px` : undefined,
        /* The box now hangs below the surface by its own dead space, so the
         * shadow has to climb back up by the same amount to sit at the feet. */
        "--contact-lift": onLedge ? `${footRoom * size}px` : undefined,
        ...style,
      }}
    >
      {onLedge ? <span className="creature__contact" /> : null}
      <span className="creature__body" />
      <span className="creature__face">
        <i />
        <i />
      </span>
    </span>
  );
}

export { Creature, CREATURE_IDS };
