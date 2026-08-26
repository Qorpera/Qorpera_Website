/* The one place the company's name lives.
 *
 * The platform is Qorpera — the original name, returned to on 2026-08-26
 * after a run of Danish-native candidates (Telaio, Delaio, Enlai). A Danish
 * platform for building companies with AI.
 *
 * Every user-visible name, domain and wordmark string is routed through here,
 * so a further rename is an edit to this file rather than a hunt through JSX.
 *
 * NOT covered by this file, and not renameable by editing it:
 * The mark lives in src/Brand.jsx. It is a drawing, not a string, so a future
 * rename means redrawing it — see RENAME.md.
 *
 * index.html reads these same values through the `brandHtml` plugin in
 * vite.config.mjs — do not hand-edit the title or og: tags there.
 */

/** Display name, in running text. */
export const NAME = "Qorpera";

/** Wordmark, as set in the footer and the header lockup. Always upper case. */
export const WORDMARK = "QORPERA";

/** What the product does, in the page title and og:title.
 * Site copy is Danish — decided 2026-08-24. The product sells into Denmark,
 * so the page speaks Danish; brand names (Dinero, MitID) stay as they are. */
export const TAGLINE = "Start din virksomhed i Danmark";

/** Footer line under the wordmark. */
export const PROMISE = "Danske virksomheder, bygget til at arbejde.";

/** Domains shown as product proof inside the mockups. */
export const DOMAINS = {
  /** The company computer's browser chrome. */
  work: "qorpera.dk",
  /** The shared company file. */
  cloud: "qorpera.dk",
};

/** Year in the footer copyright. */
export const YEAR = 2026;

export const BRAND = { NAME, WORDMARK, TAGLINE, PROMISE, DOMAINS, YEAR };
export default BRAND;
