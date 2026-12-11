# Forslag: Qorpera i kobolt (2026-12-11, third pass)

A proposed new look for qorpera.com, in the style of the Droppy Mac app site (getdroppy.app). It is
a proposal, not live. Nothing in `landing/` changed, and the live site is untouched.

## Third pass (Jonas: "remove that part about investing in the idea. the first screen uses an old setup with agents-first. we should use an interface first UX that shows the company get built, not agents get hired")

- **The price section is gone.** "Vi investerer i din idé" (the Lerhave card and the slider) is cut,
  along with its CSS and the slider code. The links that pointed to it now go to the questions
  ("Spørgsmål" in the product nav and the dock) or to the platform page (the outro). "Hvad koster
  det?" in the FAQ still answers the price, word for word as before. The page turns white at the FAQ.
- **The hero laptop now shows the company's interfaces being built, starting in the Co-Founder
  chat.** It is `hero.html`, loaded in an iframe inside the laptop, drawn from today's released client
  (Qorpera/qorpera_base `packages/web`, read at 20d4ede, 11 Dec), not from the old `hire` replica.
  (A first version opened on the new-company and founding screens; Jonas: "I would skip the page of
  the creation of the company, and focus on showing the companies interfaces get built, starting on
  the co-founder chat".)
  1. The Co-Founder's chat, open from the Co-Founder card. Daniel writes Lerhave's idea and sends it.
  2. The Co-Founder works ("Co-Founder arbejder" with its crown) and answers in three short steps.
     With each step an interface appears in the sidebar with its agent at work: Identitet, then
     Hjemmeside, then Produkt. The Agenter count goes 1, 2, 3. Its last message points to the
     sidebar.
  3. Identitet opens and fills in: logo, ordmærke, the name, Mission og ambition, the palette and the
     type, while "Lerhaves udtryk" works and then replies.
  4. Hjemmeside opens: an exploration, "Forsidens udtryk", offers three front pages (Værkstedet,
     Glasurerne, Om aftenen). The pointer flicks through them and picks one with "Brug denne".
     Then it loops.
  On a phone (the frame is narrower than 640 px) it plays at 390×760 in the client's own mobile
  layout: the chat has its own header, the sidebar is a drawer that opens to show the new
  interfaces, and the agents window is the collapsed pill.
- **Where the hero comes from.** The markup mirrors the real views as rendered in jsdom (rail,
  the Co-Founder's conversation with a member message, progress and final replies and the working
  row, Identity overview, Website with its sessions drawer). The
  styling is the client's own compiled CSS, trimmed by `tools/prune-client-css.mjs` to the rules the
  hero uses (840 KB to 56 KB; the computed styles of every element match the full stylesheet at both
  sizes). The interface figures are the client's own PNGs. The Danish words are from the client's
  dictionary. Ours: the chat messages, Lerhave's logo, its palette and type picks, the mission lines, the
  three front pages and their copy (built from the live site's Lerhave photos), and the pointer.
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

The build has two pages, `index.html` and `hero.html`. It copies only the shared files the replicas
load (`cast/v4`, `people`, `lerhave` from `landing/public`) and the hero's license notices
(`dist/licenses/`), and makes their paths relative, so the folder works under any path.

To refresh the hero's CSS after the client changes: build `packages/web` in qorpera_base
(`node scripts/build.mjs`), join its `app-*.css` and `deferred-*.css` into one file, put that file in
place as `hero/client.css` (with the font url pointing at `./source-sans-3-latin-normal.woff2`),
start the dev server, and run, from this folder:

```
node tools/prune-client-css.mjs <joined.css> http://localhost:5190/hero.html hero/client.css
```

It plays the hero for about 36 seconds at both sizes, with and without reduced motion, and keeps the
rules that matched an element at some moment. The empty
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

- The hero alone, at 1440×860 and 390×760, frame by frame in real time: the message typed and sent,
  the Co-Founder's replies with Identitet, Hjemmeside and Produkt appearing in the sidebar,
  Identitet filling in, the three front pages and "Brug denne". The phone drawer opens and closes as
  the client's does.
- The trimmed CSS against the full client CSS: no differences in computed styles for any element at
  either size, in the end state and mid-chat (one send button caught mid-transition aside).
- The page at 1440×900, 820×1000 and an iPhone 13 (390×664): the hero scales into the laptop, the
  FAQ follows the app section, and there are no links left to `#prisen`.
- The built `dist/` served statically: no console errors, no failed requests.
- Not checked: Safari, Firefox, a screen reader. On a phone the hero frame (354×690) is a little
  taller than the visible screen. A shorter frame squeezes the client's own rail so that the
  Co-Founder card overlaps the Agenter row, so I kept the taller one.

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
- `hero.html`, `hero/hero.js`, `hero/hero.css`: the hero scene and its timeline.
- `hero/client.css`: the client's compiled CSS, trimmed. `hero/figures/*.png` and
  `hero/source-sans-3-latin-normal.woff2`: from the client. Their notices are
  `hero/LICENSE-client.txt` (MIT) and `hero/source-sans-3-OFL.txt` (SIL OFL 1.1).
- `tools/prune-client-css.mjs`: the trimming script, as above.
- `assets/app-icon.png`, `assets/favicon.svg`: copies from `landing/public`.
- `assets/qorpera-wordmark.svg`: the locked wordmark with its fill set to `currentColor`.
- `assets/fonts/inter-latin-wght.woff2`: Inter (SIL OFL 1.1, licence beside it), from
  `@fontsource-variable/inter` 5.3.1.
