import { NAME } from "./brand.js";

/* Supplied outlined lettering keeps the approved wordmark exact, with or
 * without the material icon. Never reconstruct the lettering with text. */
function BrandLockup({ href = "#top", label = `${NAME} home`, onClick, surface = "light", className = "", wordmarkOnly = false }) {
  return (
    <a
      className={`brand-mark${className ? ` ${className}` : ""}`}
      href={href}
      aria-label={label}
      onClick={onClick}
    >
      <img
        className={wordmarkOnly ? "brand-mark__wordmark" : "brand-mark__lockup"}
        src={wordmarkOnly ? "/brand/final/qorpera-wordmark.svg" : `/brand/final/qorpera-lockup-${surface}-1600.png`}
        width={wordmarkOnly ? 251.89163 : 1600}
        height={wordmarkOnly ? 67.45847 : 400}
        alt={NAME}
        decoding="async"
      />
    </a>
  );
}

export { BrandLockup };
