# Forslag: Qorpera i kobolt (2026-12-11, third pass)

A proposed new look for qorpera.com, in the style of the Droppy Mac app site (getdroppy.app). It is
a proposal, not live. Nothing in `landing/` changed, and the live site is untouched.

## Third pass (Jonas: "remove that part about investing in the idea. the first screen uses an old setup with agents-first. we should use an interface first UX that shows the company get built, not agents get hired")

- **The price section is gone.** "Vi investerer i din idé" (the Lerhave card and the slider) is cut,
  along with its CSS and the slider code. The links that pointed to it now go to the questions
  ("Spørgsmål" in the product nav and the dock) or to the platform page (the outro). "Hvad koster
  det?" in the FAQ still answers the price, word for word as before. The page turns white at the FAQ.
- **The hero laptop is a still screenshot of the real client: the Co-Founder chat, with the
  company's new interfaces in the sidebar.** Daniel has written Lerhave's idea to the Co-Founder. It
  has answered in steps, and Identitet, Hjemmeside and Produkt now stand in the sidebar under the
  Co-Founder card, each with an agent at work. On a phone (the frame narrower than 640 px) it is the
  same moment in the client's mobile layout, with the sidebar open (cropped to the sidebar).
  - History: a first cut animated the new-company and founding screens. A second animated the chat
    and then the interfaces, in a hand-made copy of the client. Jonas: "the co-founder is in the
    wrong position, without eyes? the interfaces are buggy asf. it shouldn't be a video but a clean
    visual". The copy had put the Co-Founder card below the interfaces (the client puts it at the
    top) and drew it from this site's cast art, which has no face (the client's figure code draws
    one).
  - How the images are made: the client's own modules (`renderRail`, `ConversationView`, the
    surfaces store) from Qorpera/qorpera_base `packages/web` at 20d4ede (11 Dec) are bundled with the
    client's own esbuild settings and mounted in Chromium with the client's compiled CSS, its avatar
    scripts and the unit tests' fixture data, in Danish. The three interfaces are made with the
    store's own `createSurface`, as the Co-Founder's tool does. The messages are ours. Rendered at
    1440×860 and 390×760 at 2× with reduced motion, so the figures hold still with their eyes open.
    See "Redrawing the hero" below.
- **Copy.** The hero lede and the outro no longer say the Co-Founder "ansætter holdet". They now say
  you watch the company take shape (identitet, hjemmeside og produkt) and that the Co-Founder lays
  the identity.
- **Not changed, and still agents-first:** the "Et helt hold" film cards and the clickable "Hele
  virksomheden" laptop still use the live site's older replicas (`mail`, `site`, `books`,
  `together2`, `decide`, `whole`), which show the agent roster, not the interface rail.

## Second pass (Jonas: "we do not need it to be that long. and the wallpaper style was not what i wanted to copy - the screens should still be showing off the platform, not artwork about agents")

- **The stippled agent art is gone.** No dot engravings, sparkles, ribbons or canvas scenes are left.
- **Every screen is the platform.** The screens are the live site's own replicas of the web client
  (`landing/src/story/story.js` with `kit.css`, `living.css`, `precise.css`, `stepout.css`,
  `whole.css`, and the figures from `landing/src/bricks`). They are imported as they are, not copied
  or redrawn, so they match what qorpera.com shows today and play the same way:
  - hero laptop: the Co-Founder hires the team (`hire`), in a browser window at app.qorpera.com
    (replaced in the third pass, see above)
  - film of cards: Postkasse (`mail`), Webdesign building and going live (`site`), Bogholder in the
    Bank (`books`), Maya and Daniel in the same thread (`together2`)
  - "Agenterne spørger": the question card (`decide`). Click a name, or wait for the pointer.
  - "Hele virksomheden": the whole app (`whole`), clickable. Open a thread, Postkassen, Medlemmer or
    Koncepter, or answer Marked.
- **Shorter.** The roster marquee, the three product rows and the made-up "Venter på dig" list are
  cut. The question section is a single panel with its heading inside it. The page went from ten
  sections to eight, and the desktop page is about 8,700 px tall.
- Kept from the first pass: the dark stage that turns white at the price, kobolt and lavender, the
  pill buttons, the two navs, the dock, the four promises, the price card and slider, the eight Q&As
  word for word, the outro and the footer. (The price card and slider went in the third pass.)

## How to open it

It needs the landing app's Vite (the replicas are ES modules). From `landing/`:

```
npx vite --config ../docs/proposals/2026-12-11-kobolt/vite.config.mjs
```

That serves it at http://localhost:5190/. To build a static copy into `dist/` (git-ignored):

```
npx vite build --config ../docs/proposals/2026-12-11-kobolt/vite.config.mjs
```

The build copies only the shared files the replicas load (`cast/v4`, `people`, `lerhave` from
`landing/public`) and makes their paths relative, so the folder works under any path.

### Redrawing the hero

The harness is not kept in this repo. In a checkout of qorpera_base, build `packages/web`
(`node scripts/build.mjs`). Write a small entry that imports `test/register-lazy.ts`,
`test/fixtures.ts` and `test/surface-fixtures.ts`. In it, build a `CompanyController` with a
Co-Founder (`templateId: "co-founder"`, no saved appearance) and its session, a local
`SurfacesStore` with `createSurface` for each interface, and mount `renderRail` and
`ConversationView` in `.frame > .body > aside.rail + main.main`. Set the store's `realtime` to
`connected`, or the rail shows "forbinder". Bundle it with `bundleOptions` from `scripts/bundle.mjs`,
aliasing `vitest` to a small `vi` stand-in (`fn`, `spyOn`, `stubGlobal`) and `node:fs`/`node:path`
to stubs. Serve it beside the built `app` and `deferred` CSS and `assets/avatars/*.js`, and
screenshot it with reduced motion. The empty
PostCSS setting in the config keeps Vite from loading the repo root's Tailwind config, which
belongs to the old Next.js app.

## What was taken from the reference, and what is ours

From the reference (layout and mood only, no assets or copy): a black stage with huge, tight,
centred two-tone headlines, then white for the price and questions. Laptop mockups on bright fields,
a horizontal film of dark cards with captions, a lavender panel, pill buttons, a global nav plus a
sticky product nav that turns light, a floating buy bar, a rotating quote line with a facts row,
an FAQ accordion, the app icon at the close, and a pale footer with a large faint wordmark.

Ours: the copy (Danish, from the live pages and the replicas), the kobolt `#1420ea`, and the
platform itself on every screen. The browser bar around the app ("app.qorpera.com") is the only
frame drawn here. It is a plain browser bar, because the client is a web app.

## Where it departs from earlier rules (for Jonas to decide)

- A dark stage and kobolt instead of paper and the sky. There are no clouds (15 Nov rule).
- Inter for the page's headlines instead of Titan One. The `08.00` / `Maya` labels over the
  replicas are restyled to match the page.
- The replicas sit on kobolt fields and a lavender panel, not on cream.

## Checked (third pass)

- The hero images are the client's own rendering: its rail with the Co-Founder card on top and
  figures with faces, its conversation view and its CSS. There were no console errors while
  rendering.
- The page at 1440×900 and on an iPhone 13 (390×664): the screenshot fills the laptop's browser, the
  phone gets the sidebar image, the FAQ follows the app section, and no links point to `#prisen`.
- The built `dist/` served statically: no console errors, no failed requests.
- Not checked: Safari, Firefox, a screen reader.

## Checked (second pass)

- Rendered in Chromium at 1440×900 and 390×844, both from the dev server and from the built
  `dist/`. There were no console errors and no failed requests.
- Exercised by a script:
  - answering the question card ("Drejeværk" gets its reply)
  - opening Marked in the whole app and answering "Caféer"
  - the slider at 0, 25k, 150k, 325k and 2 mio. (0, 2.500, 12.500, 19.000 and 29.500 kr., as in
    `/vilkaar`)
  - the dock: hidden at the top and at the close, shown in between
  - the nav: light from the price onward, dark at the app
  - the film arrows and the quote dots
- Not checked: Safari, Firefox, a screen reader. On a phone the Webdesign card is small, because
  that replica has no narrow layout (the same is true on the live site).

## Files

- `index.html`, `style.css`, `app.js`: the page. Every class is prefixed `k-` so it cannot collide
  with the landing CSS it loads. No comments in the code, per Jonas's rule.
- `vite.config.mjs`: dev server and static build, as above.
- `assets/hero-app.webp`, `assets/hero-app-phone.webp`: the hero's screenshots of the client, as
  above.
- `assets/app-icon.png`, `assets/favicon.svg`: copies from `landing/public`.
- `assets/qorpera-wordmark.svg`: the locked wordmark with its fill set to `currentColor`.
- `assets/fonts/inter-latin-wght.woff2`: Inter (SIL OFL 1.1, licence beside it), from
  `@fontsource-variable/inter` 5.3.1.
