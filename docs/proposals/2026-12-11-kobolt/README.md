# Forslag: Qorpera i kobolt (2026-12-11, seventh pass)

A proposed new look for qorpera.com, in the style of the Droppy Mac app site (getdroppy.app). It is
a proposal, not live. Nothing in `landing/` changed, and the live site is untouched.

## Seventh pass (Jonas: "the laptops should just look like the one on the website - thinner, rounded screen, clean")

The laptop is remodelled after the reference's:
- **Seen straight on from 22° above.** The lid leans back by the same angle, so the screen faces
  you flat. The keyboard deck shows in perspective below it. Every laptop on the page uses the same
  view.
- **Thinner.** The base is 8 mm and the lid 3.4 mm, at the model's 312 mm width.
- **A rounded screen.** The lid, the bezel and the screen have rounded corners all round. A thin
  silver rim goes round a narrow black bezel (about 5 mm), with only a camera dot at the top.
- **Clean.** There is no glare on the screen and no notch. The keyboard is one flat plate with
  printed keys, and the speaker grilles are pale. The trackpad is large, with a fine edge, and the
  front edge has a small opening scoop.
- The images are taller now, so the hero and app laptops are 1060 px wide and the carousel
  laptops 720 px.

## Sixth pass (Jonas: "the laptops look shit now, and STILL sit inside these inline windows? and don't make the website into the phone view, looks bad")

- **The laptops are rendered in 3D.** A generic silver laptop is modelled in three.js
  (`render/laptop.html`): an aluminium body with rounded, bevelled edges, a black keyboard with a
  real key layout, speaker grilles, a trackpad, a hinge, and a lid with a black bezel and a camera.
  The client's screenshot is the screen itself, at its own colours, with a faint glare. The
  laptops are rendered on a transparent ground and saved as WebP with alpha, so they sit directly
  on the black stage. It is our own model, not Apple's.
  - Hero: turned 12°, seen from 9° above.
  - The carousel: all three turned 22°, seen from 15° above. They lean the same way, like a row of
    machines on a table.
  - "Hele virksomheden": straight on, from 8° above.
- **No windows inside windows.** The browser bar ("app.qorpera.com") is gone from every screen, so
  the app fills the display. The carousel lost its dark card boxes, and the app section lost its
  kobolt field. The laptops stand on the page, with only the caption below.
- **Hjemmeside is a desktop site again.** The card now shows the shop's product page for "Høj kop,
  Rust", in the client's own website preview: a large photo, the price, the four glazes, "Læg i
  kurv", and the cup's measures from `specs.json`. The app laptop further down shows the front
  page, so the two do not repeat each other. The caption: "Butikken bygger på identiteten. Se hver
  side, før den går live."
- **Phones get the same laptops**, scaled down, instead of separate phone screenshots. The phone
  stills, the hero's phone image and the deck SVG are deleted.

## Fifth pass (Jonas: "let the interface shine, toggle off the right sidepanel, and have the left one compacted. The identity visual does not translate ... it just seems texty and unintuitive. I would have each of the boxes in the carousel be a laptop instead too, and tilt it more, like in the reference website")

- **Every laptop is now a tilted MacBook**, as on getdroppy.app: you see the keyboard deck from
  above, in perspective, under the screen. The browser fills the screen edge to edge, inside a
  black bezel with a silver rim.
  - The deck is one SVG (`assets/laptop-deck.svg`, 12 KB). Its keys and trackpad are drawn in
    perspective, so no CSS 3D is needed.
  - The hero, the three carousel cards and the "Hele virksomheden" laptop all use it.
  - Below 900 px the frame falls away as before. Below 640 px the carousel shows the client's
    phone layout of each page instead of a laptop, because a laptop that small can't be read.
- **The sidebar is compact, and the right panel is closed.** The stills use the client's own
  compact rail: `RailLayout` at its 80 px width, where only the figures show. Hjemmeside's
  Sessioner panel is closed with the client's own toggle, so the interface fills the screen. Its
  button keeps a "1" for the session still running. The shop's nav got more room on the right, so
  the button no longer covers "Kurv (0)".
- **Identitet is visual now.** Lerhave's `identity/layout.json` lays the page out as a brand board:
  - the logo and the wordmark, large, on light ground
  - the colours, named after the glazes on the cups (Ler, Sand, Rust, Mos, Nat)
  - the type

  The name, its line, the mission and ambition cards, and the dark grounds are gone from it. A
  layout file is something an agent writes, so this is still the platform's own page. The
  headings are written in Danish, because the client does not translate a custom layout's own
  titles. The caption says what it is for: "Logo, farver og skrift, samlet ét sted. Hjemmesiden
  bygger videre på dem."
- **Hjemmeside's card is the client's phone preview** (its iPhone 16 frame), so it does not repeat
  the app laptop, which shows the same site on a computer. The caption: "Se den på computer og
  telefon, før den går live."
- The app section's lede now reads "Virksomhedens interfaces i siden. Det, du arbejder på, fylder
  resten."
- The film's arrows now update when the track's size changes. Before this, they could show
  "Næste" as disabled on first load.

## Fourth pass (Jonas: "yes, redo those two sections the same way")

The two sections that still showed the old agents-first replicas are now stills of the real client,
made the same way as the hero.

- **"Et helt hold" is now "Identiteten først. Resten bygger på den."** It is the same horizontal film
  with its arrows, now with three cards, one for each interface the Co-Founder made in the hero:
  - **Identitet**: logo and wordmark on light and dark ground, the name and its line, Mission and
    Ambition, the palette.
  - **Hjemmeside**: Lerhave's front page in the preview, with the panels hidden.
  - **Produkt**: a 3D model of the cup in the stage, Samlet/Adskilt, the name and its line.

  On a phone each card gets the client's mobile layout of the same page, scrolled past the tabs.
  The nav link and the footer link now say "Interfaces" (`#interfaces`).
- **"Hele virksomheden" is now a still.** It shows the whole app with Hjemmeside open: the rail, the
  preview of the front page, and the Sessioner panel with "Lav tre forslag til forsiden" running. It
  is no longer clickable, so the lede and the line under it are rewritten. The line no longer
  mentions the bookkeeper and money; "Kan agenterne flytte mine penge?" in the FAQ still answers
  that. On a phone it is the same desktop image, scaled down. The client's own phone layout of this
  page puts the panel button on top of the site's "Kurv (0)", so I did not use it.
- **The hero is re-rendered** in the same state, so its rail matches: the company name in the rail
  now takes Lerhave's identity (the serif, in rust), as the client does once there is an identity.
- **The note in the corner** said the screens were the same renderings as today's site. It now says
  they are screenshots of the real app, with Lerhave as the example.
- **What is ours in these pictures, and what is the client's.** The client draws everything: the
  rail, the interface pages, the 3D stage and its light, the preview frame, the Sessioner panel.
  The content it draws is ours, made for Lerhave and written into the local store as the files an
  agent would write:
  - `identity/company.json`, `tokens.json`, `voice.md`, `logo.svg`, `wordmark.svg`. The logo and
    wordmark are set in Caladea, as paths.
  - The product's `specs.json` and `object.json`, with the line "Illustrativ model af koppen" as the
    platform's object kit asks for a model you made yourself. Also `kop.glb`, a mug built as a lathe
    in a small script.
  - The website: the Lerhave shop from the live site's replica (its cup photos from
    `landing/public/lerhave`), as a page in the preview frame.

  The platform's object kit (`packages/runtime/kits/object/KIT.md`) tells agents to build such
  models in Blender and export `.glb`, so showing one is not a promise the platform cannot keep.
- **Removed:** the CSS for the old cards (`mail`, `site`, `books`, `together2`) and the `whole`
  laptop. Also `lerhave` from the files the build copies, which nothing loads any more.
  `story.js` and the landing CSS stay, for the question card (`decide`).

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
    See "Redrawing the screenshots" below.
- **Copy.** The hero lede and the outro no longer say the Co-Founder "ansætter holdet". They now say
  you watch the company take shape (identitet, hjemmeside og produkt) and that the Co-Founder lays
  the identity.
- **Not changed in this pass, and still agents-first:** the "Et helt hold" film cards and the
  clickable "Hele virksomheden" laptop still used the live site's older replicas. Both were redone in
  the fourth pass.

## Second pass (Jonas: "we do not need it to be that long. and the wallpaper style was not what i wanted to copy - the screens should still be showing off the platform, not artwork about agents")

- **The stippled agent art is gone.** No dot engravings, sparkles, ribbons or canvas scenes are left.
- **Every screen is the platform.** The screens are the live site's own replicas of the web client
  (`landing/src/story/story.js` with `kit.css`, `living.css`, `precise.css`, `stepout.css`,
  `whole.css`, and the figures from `landing/src/bricks`). They are imported as they are, not copied
  or redrawn, so they match what qorpera.com shows today and play the same way:
  - hero laptop: the Co-Founder hires the team (`hire`), in a browser window at app.qorpera.com
    (replaced in the third pass, see above)
  - film of cards: Postkasse (`mail`), Webdesign building and going live (`site`), Bogholder in the
    Bank (`books`), Maya and Daniel in the same thread (`together2`) (replaced in the fourth pass)
  - "Agenterne spørger": the question card (`decide`). Click a name, or wait for the pointer.
  - "Hele virksomheden": the whole app (`whole`), clickable. Open a thread, Postkassen, Medlemmer or
    Koncepter, or answer Marked. (Replaced in the fourth pass.)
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

The build copies only the shared files the question card loads (`cast/v4` and `people` from
`landing/public`) and makes their paths relative, so the folder works under any path.

### Redrawing the screenshots

The harness is not kept in this repo. In a checkout of qorpera_base, build `packages/web`
(`node scripts/build.mjs`). Write a small entry that imports `test/register-lazy.ts`,
`test/fixtures.ts` and `test/surface-fixtures.ts`. In it, build a `CompanyController` with a
Co-Founder (`templateId: "co-founder"`, no saved appearance) and its session, a local
`SurfacesStore` with `createSurface` for each interface, and mount `renderRail` and
`ConversationView` in `.frame > .body > aside.rail + main.main`. Set the store's `realtime` to
`connected`, or the rail shows "forbinder". Give the store a `migration` with no agents and no
boards, or every page shows the "Saml ... i Surfaces" banner. Bundle it with `bundleOptions` from `scripts/bundle.mjs`,
aliasing `vitest` to a small `vi` stand-in (`fn`, `spyOn`, `stubGlobal`) and `node:fs`/`node:path`
to stubs. Serve it beside the built `app` and `deferred` CSS and `assets/avatars/*.js`, and
screenshot it with reduced motion.

For the interface pages, mount `SurfaceView` for the slug after `store.openSurface(slug)`. Write
the content into the store's `localStudioBase` (identity files under `identity/`, the product's
under its `folderRoot`) and the model into `localStudioBinaries`, and let `readStudioBinary`
return the `.glb`'s bytes. Set the preview iframe's `srcdoc` to the site page. Hjemmeside's card is
taken after the client's own "Skjul paneler"; the product page is scrolled past its tabs. Desktop
cards: 1720×920 (Hjemmeside 1288×920), `main.main` only, cropped to 3:2. Phone cards: iPhone 13,
cropped to 390×520. The app laptop: 1440×860 at 2×.

Sixth pass: the Hjemmeside card loads a second site page, `kop.html` (the product page), in the
preview's `srcdoc` instead of the front page. Each still (1440×860 at 2×) is then put on the
laptop with `render/laptop.html`. Put three.js 0.170.0 beside it (`npm i three@0.170.0` in that
folder, so `node_modules/three` resolves), put the stills in `render/scr/` as `hero.png`,
`identitet.png`, `hjemmeside.png`, `produkt.png` and `app.png`, and serve the folder on port 5210.
Then run `node render/shot.cjs out.png "shot=identitet&w=4000&h=2667"` for each still. The
default view is straight on from 22° above. Crop each PNG to its alpha bounds plus 16 px, then
scale it to 2000 px wide for the carousel or 2600 px for the hero and the app, and save it as WebP
with alpha at quality 86. Headless Chromium renders it with SwiftShader (software GL).

Fifth pass: put `qorpera.web.rail-width.v6 = 80` in `localStorage` and mount the client's
`RailLayout` on the frame for the compact rail. Close the Sessioner panel with
`store.togglePreviewPanel`. For the phone preview, set the store's `device` to `mobile`. Identitet
and Produkt are scrolled 150 px so the floating composer does not cover the colours or the name.
Every laptop still is 1440×860 at 2×. The bundle also needs `three-*.js` from the
client's `dist/build` beside it.

The empty
PostCSS setting in the config keeps Vite from loading the repo root's Tailwind config, which
belongs to the old Next.js app.

## What was taken from the reference, and what is ours

From the reference (layout and mood only, no assets or copy): a black stage with huge, tight,
centred two-tone headlines, then white for the price and questions. Laptop mockups on bright fields,
a horizontal film of dark cards with captions, a lavender panel, pill buttons, a global nav plus a
sticky product nav that turns light, a floating buy bar, a rotating quote line with a facts row,
an FAQ accordion, the app icon at the close, and a pale footer with a large faint wordmark.

Ours: the copy (Danish, from the live pages and the replicas), the kobolt `#1420ea`, and the
platform itself on every screen. The laptop is our own 3D model of a generic laptop (sixth pass),
with no logo on it. The reference's dark card boxes around its laptops were left out.

## Where it departs from earlier rules (for Jonas to decide)

- A dark stage and kobolt instead of paper and the sky. There are no clouds (15 Nov rule).
- Inter for the page's headlines instead of Titan One. The `08.00` / `Maya` labels over the
  replicas are restyled to match the page.
- The replicas sit on kobolt fields and a lavender panel, not on cream.

## Checked (seventh pass)

- The page at 1440×900 and on an iPhone 13, from the dev server and from the built `dist/`. All
  three laptops in the film, stepping through with the arrows.
- The built `dist/` served statically: no console errors, no failed requests, and all five laptop
  renders requested.
- Not checked: Safari, Firefox, a screen reader.

## Checked (sixth pass)

- The page at 1440×900 and on an iPhone 13, from the dev server and from the built `dist/`. All
  three laptops in the film, stepping through with the arrows. The hero and app laptops on black,
  with no box or browser bar.
- The built `dist/` served statically: no console errors, no failed requests. It requests the five
  laptop renders, and none of the deleted images.
- Not checked: Safari, Firefox, a screen reader.

## Checked (fifth pass)

- The page at 1440×900 and on an iPhone 13. All three laptops in the film, stepping through with
  the arrows. On the phone, the phone cards and no laptop.
- The built `dist/` served statically: no console errors, no failed requests. The deck, the three
  laptop stills, the new app still and the phone cards are all requested.
- Not checked: Safari, Firefox, a screen reader.

## Checked (fourth pass)

- Each interface page rendered by the client with no console errors (one WebGL performance warning
  from headless Chromium's software GL).
- The page at 1440×900 and on an iPhone 13: the cards and the laptop fill their frames, the phone
  gets the phone cards, the film arrows still scroll.
- The built `dist/` served statically: no console errors, no failed requests. All seven new images
  and both hero images were requested.
- Not checked: Safari, Firefox, a screen reader.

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
- `assets/hero-app.webp`: the hero laptop. `assets/lap-{identitet,hjemmeside,produkt}.webp`: the
  film's laptops. `assets/app-hjemmeside.webp`: the "Hele virksomheden" laptop. All five are 3D
  renders, with the client's screenshot on the screen and a transparent ground.
- `render/laptop.html`, `render/shot.cjs`: the laptop model and the script that renders it, as
  in "Redrawing the screenshots". They are not part of the built page.
- `assets/app-icon.png`, `assets/favicon.svg`: copies from `landing/public`.
- `assets/qorpera-wordmark.svg`: the locked wordmark with its fill set to `currentColor`.
- `assets/fonts/inter-latin-wght.woff2`: Inter (SIL OFL 1.1, licence beside it), from
  `@fontsource-variable/inter` 5.3.1.
