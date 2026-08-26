/* Qorpera wordmark.
 *
 * There is no symbol. The mark is the word, set in the display serif — the same
 * face and weight as the page's headlines, so the brand reads as the same hand
 * that wrote everything else.
 *
 * A loom glyph stood here for one round (the previous name, Delaio, was a
 * coined take on the Italian telaio, the loom). It was a closed frame with weft threads
 * across the opening, and it kept reading as a UI icon — a list view, a text
 * block — rather than as a mark. Lightening it and standing it upright fixed
 * the craft without fixing the read, so it came out. It is in the history if a
 * symbol is ever wanted again; do not restore it without solving that problem.
 *
 * This also retires the last of the header's load motion. The predecessor
 * morphed `Company41 -> CompanyAI`; the loom wove its threads in once. A
 * wordmark with nothing to reveal should not be given something to do.
 */

/** The header and footer lockup. Wordmark only. */
function BrandLockup({ wordmark, href = "#top", label, onClick, className = "" }) {
  return (
    <a
      className={`brand-mark${className ? ` ${className}` : ""}`}
      href={href}
      aria-label={label}
      onClick={onClick}
    >
      <span className="brand-mark__word" aria-hidden="true">{wordmark}</span>
    </a>
  );
}

export { BrandLockup };
