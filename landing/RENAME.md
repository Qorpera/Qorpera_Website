# Renaming this site

**Done twice: Company41 -> Telaio -> Delaio (both 2026-08-24).** This is the
record of how, and of what a future rename would still cost.

Telaio -> Delaio was the cheap kind and proved the wiring: `src/brand.js`, the
glyph's export name, and comments — the mark itself survived, because the loom
drawing derives from the word's *meaning*, not its letters.

## What is swappable

`src/brand.js` is the single source of truth for every user-visible name,
domain and wordmark string. Editing that one file changes:

| Surface | Where it renders |
|---|---|
| `NAME` | product-preview and compute-stage aria-labels, download title, footer copyright, header label |
| `WORDMARK` | header and footer lockups |
| `TAGLINE` | `<title>`, `og:title` |
| `PROMISE` | footer line |
| `DOMAINS.work` | browser chrome inside the company-computer mockup |
| `DOMAINS.cloud` | company-file card |
| `YEAR` | footer copyright |

`index.html` cannot import a module, so it carries `%BRAND_NAME%` and
`%BRAND_TAGLINE%` placeholders that the `brandHtml` plugin in
`vite.config.mjs` substitutes from that same module. Do not hand-edit the title
or `og:` tags.

## What the rename actually cost

The strings were the cheap part. The expensive part was the mark, exactly as
predicted before the name was chosen:

- **`src/Brand.jsx` was rewritten from scratch.** The Company41 mark encoded
  `41` as geometry precisely so it could morph into `AI` -- the 4's diagonal was
  the A's left leg, the 1's flag retracted into an I. `Telaio` has no digits, so
  every path in that file was dead on the day the name changed. The new mark is
  a loom: a closed frame with weft threads across the opening, the lower one
  short because the cloth is still being woven.
- **`src/AnimatedBrand.jsx` was deleted.** It drew `COMPANY41 -> COMPANYAI` as
  canvas text, ~200 lines of glyph interpolation serving a pun that no longer
  exists. The replacement is a static wordmark in the display serif plus a
  one-time CSS weave on the threads, which is both simpler and keeps the
  never-loops doctrine intact.
- Worth noting: that file was already dead code before the rename -- nothing
  imported `Brand.jsx` at all, because `AnimatedBrand.jsx` redrew the glyph
  itself in canvas. The rename surfaced the duplication.
- `AGENTS.md` lost its entire Logo section and both hero motion bullets.

Correction to an earlier version of this document: **the favicon was never the
wordmark glyph.** `scripts/make-favicon.mjs` composites Folio, the product
mascot, so `public/favicon*.png` needed no work. The mark does appear as the
app tile inside the company-computer mockup, which did.

## If it is renamed again

1. Register the domains first -- they are first-come.
2. Redraw the mark. This is the long pole and it may decide the name: some
   words carry a visual idea and some do not. `Telaio` had one waiting.
3. Update `src/brand.js`.
4. Update the Logo section of `AGENTS.md`.
5. `npm run build && npm run test:sites` before any Sites handoff.

Renaming the *platform* (`Qorpera` itself, not this site) remains a much larger
job -- roughly 952 files, 238 `.qorpera` path references, `QORPERA_*` env vars
and 8 on-disk schema strings (`qorpera.*/v1`). That is a data migration, not a
find-and-replace, and is out of scope for this repo.
