# Forslag: Qorpera i kobolt (2026-12-11)

A proposed new look for qorpera.com, modeled on the style of the Droppy Mac app site
(getdroppy.app), which Jonas fell in love with. It is a proposal, not live. Nothing in `landing/`
changed. The live site is untouched.

Open `index.html` through any static server, e.g.
`python3 -m http.server -d docs/proposals/2026-12-11-kobolt 5190`. It needs no build step and makes
no outside requests.

## What was taken from the reference, and what is ours

Taken from the reference style (layout and mood only; no assets, copy or artwork):

- A black, Apple-like stage at the top that turns white for the price, the questions and the close.
- Huge, tight, centred headlines (Inter 650, about −0.03 em). Two-tone heads: the second line is grey.
  Lead-ins are bold, and the grey sentence continues from them.
- Electric kobolt fields (`#1420ea`) with white **dot-engraved art**, twinkling four-point sparkles
  and wind ribbons.
- Pill buttons: solid kobolt, plus lavender `#e2e5ff` with kobolt ink. "Læs mere" pills carry a round
  plus.
- A thin global nav, then a sticky product nav that goes light over the white sections, and a
  floating "0 kr., indtil du sælger" dock at the bottom.
- A rotating quote line with dots, then a row of facts. A horizontal film of cards with captions.
  A segmented control over a kobolt band. A device mockup. Marquee rows of icons with a switch
  beside the heading. Split rows for each product. A configurator for the price. A FAQ accordion.
  A close with the app icon. A pale footer with a large faint wordmark.

Ours:

- **The art is the Qorpera agents.** `app.js` engraves the app's own cast images
  (`landing/public/cast/v4`) into dots at runtime. It shades each body from its silhouette (a
  smoothed distance-field dome, lit from the upper left), hatches it on a diagonal, and draws the eyes
  where the app puts them (`FACES`, copied from `landing/src/bricks/figure-data.js`). The Agentbox is
  engraved from `made/boks.webp`. The Forsikring plate is drawn by code.
- The "island" at the top of the laptop is the question dock, `Marked spørger dig`. Click it to
  answer, and Marked replies with the app's own words.
- All copy is Danish and comes from the live pages and the in-app story (`landing/src/story/story.js`):
  the Lerhave example, the seven agents and their statuses, the question card, the bank numbers, the
  Maya thread, the price steps and the eight Q&As word for word. The slider's maths matches
  `/vilkaar`: 150.000 kr. gives 12.500 kr. (8,3 %), and 2 mio. gives 29.500 kr.
- The quote carousel holds the four promises, not testimonials. No reviews, numbers or features
  were invented.

## Where it departs from earlier rules (for Jonas to decide)

- Dark stage and kobolt instead of paper and `#0a84ff`.
- Inter instead of Titan One for headlines.
- A wind ribbon, but **no clouds**. The 15 Nov rule was "no sky, no clouds", and the reference
  leans on them heavily.
- The island is drawn as a black pill. In the app, the question dock is light. Its words are the
  app's.
- The agents sit still. Only the sparkles twinkle and the marquee slides.

## Checked

Rendered in Chromium at 1440×900 and 390×844, with no console errors. The island answer, the
question card, the tabs, the switch, the slider (0, 50k, 150k, 325k, 2 mio.) and the light/dark nav
switch were all exercised by a script. Not checked: Safari, Firefox, or a screen reader.

## Files

- `index.html`, `style.css`, `app.js`: the page (no comments in the code, per Jonas's rule).
- `assets/cast/*`, `assets/photos/*`, `assets/app-icon.png`, `assets/favicon.svg`: copies from
  `landing/public`.
- `assets/qorpera-wordmark.svg`: the locked wordmark with its fill set to `currentColor`.
- `assets/fonts/inter-latin-wght.woff2`: Inter (SIL OFL 1.1, licence beside it), from
  `@fontsource-variable/inter` 5.3.1.
