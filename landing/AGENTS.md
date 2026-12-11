# Proposal: Qorpera i kobolt, in the style of getdroppy.app (2026-12-11)

Jonas: "I've fallen in love with this website, could you make a new proposed website for qorpera in
this style?" (getdroppy.app, a Mac app site). The proposal is built as a standalone page in
`docs/proposals/2026-12-11-kobolt/` (README there). **Not live; `landing/` is unchanged.** In short:
it has a black Apple-like stage that turns white at the price, Inter 650 headlines with grey second
lines, kobolt `#1420ea` fields with the agents engraved in white dots at runtime (eyes from `FACES`),
lavender/kobolt pills, a sticky product nav, and a floating "0 kr." dock. The copy is word for word
from the live pages and `src/story/story.js`. It departs from the 15 Nov rules (dark, kobolt, Inter
instead of Titan One). Clouds were left out on purpose. Waiting for Jonas's verdict.

**Second pass, same day.** Jonas: "we do not need it to be that long. and the wallpaper style was not
what i wanted to copy - the screens should still be showing off the platform, not artwork about
agents". So:
- The dot-engraved agent art is gone.
- Every screen is now this site's own client replica. `story.js` and its CSS are imported unchanged
  through the proposal's `vite.config.mjs`: `hire` in the hero laptop; `mail`, `site`, `books` and
  `together2` as film cards; `decide` in a lavender panel; the clickable `whole` app in a second
  laptop.
- The roster marquee and the product rows are cut, which takes the page from ten sections to eight.

**Lesson:** "in the style of" a reference means its layout and type. Keep showing the product's own
screens; do not invent decorative art for it.

**Third pass, same day.** Jonas: "remove that part about investing in the idea. the first screen uses
an old setup with agents-first. we should use an interface first UX that shows the company get built,
not agents get hired". So:
- The price section ("Vi investerer i din idé") is cut from the proposal. Its links now go to the FAQ.
- The hero laptop is a still screenshot of the real client (qorpera_base `packages/web` at 20d4ede,
  its own modules and CSS mounted in Chromium with the test fixtures): the Co-Founder chat, where the
  founder's idea has become Identitet, Hjemmeside and Produkt in the sidebar. Two animated cuts came
  first. Jonas on the second: "the co-founder is in the wrong position, without eyes? the interfaces
  are buggy asf. it shouldn't be a video but a clean visual".
- The `hire` replica and this site's other `story.js` scenes predate the surface-first client. They
  are agents-first (the roster, "Ansat i dag").

**Decision:** the product is shown interface-first. The company is built as interfaces (Identitet,
Hjemmeside, Produkt…), and the agents work inside them. Do not lead with agents being hired.
**Lesson:** a replica on this site can go stale while the client moves on. Before reusing a scene,
check it against the client at `origin/master`, not against this site's own replicas.
A hand-made copy of the client drifts too: the Co-Founder card belongs at the top of the rail, and
agent figures get their faces from the client's figure code, which the cast art lacks. When a screen
must be exact, render the client's own code and screenshot it. Prefer one clean still to an
animation.

**Fourth pass, same day.** Jonas: "yes, redo those two sections the same way". So:
- The film cards are now three stills of the client, one per interface: Identitet, Hjemmeside
  and Produkt.
- "Hele virksomheden" is a still of the whole app with Hjemmeside and its Sessioner panel open.
  The hero was re-rendered to match.
- The content in these pictures is ours: Lerhave's identity files, a logo and wordmark, the cup's
  specs, a `.glb` model marked "Illustrativ model", and the shop page. It is written into the local
  store as the files an agent would write, and the client draws it.

**Lesson:** an empty interface page sells nothing. Fill it with the example company's content in
the platform's own file formats (`identity/*.json`, `specs.json`, `object.json`), and check each
claim it implies against the client and the runtime kits. Agents do make `.glb` models: see
`packages/runtime/kits/object/KIT.md`. Avoid client states that look broken, such as the panel
button over the site on a phone.

**Fifth pass, same day.** Jonas, on the stills: "let the interface shine, toggle off the right
sidepanel, and have the left one compacted". On the identity card: "The identity visual does not
translate ... it just seems texty and unintuitive". On the film: "I would have each of the boxes in
the carousel be a laptop instead too, and tilt it more, like in the reference website". So:
- Every laptop is a MacBook seen from above, with its keyboard deck in perspective
  (`assets/laptop-deck.svg`).
- Each still uses the client's compact rail, and the right panel is closed.
- Identitet is a brand board (logo, wordmark, colours, type) set by Lerhave's own
  `identity/layout.json`.
- Hjemmeside's card is the client's phone preview.

**Decision:** in product shots, the interface fills the screen. Use the compact rail and close the
side panels. **Lesson:** a page that explains itself to members (labels, mission text, light and
dark grounds) does not explain itself to a visitor. Show what the thing looks like, and let the
caption say what it is for.

**Sixth pass, same day.** Jonas: "the laptops look shit now, and STILL sit inside these inline
windows? and don't make the website into the phone view, looks bad". So:
- The laptops are 3D renders of our own generic laptop model (`render/laptop.html` in the
  proposal, three.js). The client's still is the screen. They are saved with a transparent ground.
- The carousel has no card boxes, and the screens have no browser bar.
- Hjemmeside's card shows the shop's product page in the desktop preview.

**Decision:** a device on the page is a real-looking render that stands on the stage, with the app
edge to edge on its screen. Use no box around it and no browser frame inside it. Show the website
on a computer unless a phone is the point. **Lesson:** a laptop drawn in CSS and SVG reads as a
drawing, and a frame inside a frame reads as clutter. When the brief is "like the reference",
match its craft, not only its layout.

**Seventh pass, same day.** Jonas: "the laptops should just look like the one on the website -
thinner, rounded screen, clean". The model now follows the reference's laptop:
- straight on, from above, with the screen facing you
- a thin base and lid
- rounded corners on the lid, the bezel and the screen
- a narrow black bezel with a thin silver rim
- a flat, printed keyboard
- no glare or notch

**Decision:** one laptop and one view everywhere. **Lesson:** "tilt" in the reference meant the
view from above, not a turned machine.

# The price section shows the investment (2026-11-17)

Jonas: the calculator "will turn people away, as they don't see the investment in their company, but the fee they
will pay if they achieve any revenue". Three versions were drawn (lane `variants/p4a-c`, brief `p4-brief.md`); he
picked "Vi går først": Lerhave's first four months in the app's look, our machines, computers and computer hours
growing while "Du har betalt" stays 0 kr., the first sale in June with "Du beholder" big and our share small, and
"Du ejer 100 %" against an investor's typical 10–20 %. The five steps and the moms/ChatGPT line are unchanged (they
must keep matching `/vilkaar`); the calculator sits behind "Regn på dit eget salg". Lerhave's months and hours are
labelled as an example; no kroner value is shown for what we put in. Code: `invest()` in `src/poster/poster.js`,
`src/story/invest.css`.

# Jonas's first feedback on the live site (2026-11-17)

His five asks after "Præcision 2 · Produktet træder ud" went live, all built and live the same day:
1. Hero figures fall in all at once (`cast()` in `src/poster/poster.js`).
2. No dots before the section labels ("so obviously AI generated").
3. "Hele virksomheden." is clickable after its arrival: every app, the Co-Founder, every agent and the question pill
   open what the client shows (`wholeScene` in `src/story/story.js`, `src/story/whole.css`). Drawn from the client at
   Qorpera_Base origin/master; "Nyt" is "Nyheder" there.
4. The Lerhave site redone as a quiet ceramics shop with path-traced cup photos (`public/lerhave/*.webp`, 166 KB;
   renderer kept in the lane at `variants/p3site/maker/lerhave-render/`).
5. Maya and Daniel have real profile photos (`public/people/*.jpg`, Unsplash License; sources in the lane's
   `people-credits.txt`).

# "Præcision 2 · Produktet træder ud" goes live (2026-11-17)

Jonas ran three rounds of competing designs (parallel designer agents, independent judges) in the lane
`~/work/lanes/site-bricks-20261115/` (gallery: `gallery.mjs`, launch config `site-gallery`). He picked "Ét levende
produkt" (v3), then "Præcision" (p1a), then "Præcision 2 · Produktet træder ud" (p2a): "my favorite, let's put it live
now. ill refine it with my own feedback later". This commit is p2a as built in `variants/p2a`.

- Each desktop section is one composed 1440×900 screen: kicker, one-line 60 px Titan One headline, 19 px lead, then
  the app window; grid 120–1320; three easings; blue = the company, pink = the platform hero.
- In five scenes the product steps out of its window once and rests on the grid: the hire card out of the rail, the
  "?" out of the question card, the result out of the bank app, the live site out of its panel, Maya's message into
  Daniel's screen (`src/story/stepout.css`, `lift()` in `src/story/story.js`).
- The designers built desktop only. `src/story/phone.css` (≤ 900 px) stacks every screen, lets headlines wrap, and
  leaves the card and number step-outs out on phones.
- Pages are still generated by the lane's page maker (`variants/p2a/maker`, `cat _head.js _mid.js _poster.js >
  make2.mjs && node make2.mjs ../landing`); copy `index.html`, `platform.html` and `src/story/*` across after a change.
- Not checked: Safari, Firefox, a screen reader. No independent code review before going live (Jonas: "now").

# The story redesign (2026-11-16)

**Status: uncommitted on `design/bricks-2026-11-15`; not yet in a preview.** Jonas caught that my 9/10 had been my own
score ("did these agents actually score the design, or did you just negotiate youself to one? ... the animations are
all repetittive, and visually not telling much of a story - just hiding behind the colors") and said "yes, go ahead
with the redesign". Rule since: never score my own work as if independent; independent reviewers score and their
numbers go to Jonas unedited.

- Platform = hero + five chapters + deal + FAQ. 1 Idéen: the real app shell, the idea typed into the composer, the
  Co-Founder replies, four hires land in the side panel with the client's own hire motion. 2 Arbejdet: the colour
  stage. 3 Dine valg: the client's question card, the agent turns into "?", the card folds into the answer.
  4 Overblikket: the camera starts close on "Marked · Venter på dig" and pulls back to the whole company (drawer,
  bank numbers, chart, "Marked spørger dig"). 5 Sammen: Maya and Daniel in one thread. Home = hero + 1 + 2 + 4 +
  products + promises.
- Scenes are drawn with the web client's own CSS (`src/story/kit.css`, from the trailer kit, scoped under `.q`) and
  played by `src/story/story.js`; phones get their own layouts (team strip + chat; strip + bank/chart).
- Independent scores (Opus reviewers on screenshots, desktop/phone): round 1 home 6/5 and 6/5, platform 6/4 and 7/5,
  Agentbox 4/3 and 4/4, Forsikring 4/3 and 4/4; round 2 home 7/5.5 and 6.5/5.5, platform 7/5 and 7/5, Agentbox 5/4 and
  5/4, Forsikring 5.5/5 and 5/5. Fixes after round 2 are not yet re-reviewed.
- What caps Agentbox and Forsikring per both rounds: no product content (what the box is, what is covered, price,
  date, sign-up). That needs Jonas; nothing was invented.
- No code comments in the site code I wrote (Jonas's rule).

# Qorpera as posters (2026-11-15, round 3; replaces the bricks below as the site's look)

**Status: uncommitted, on `design/bricks-2026-11-15`. Preview deploy 15 Nov (Jonas: "Yes, preview link"): dpl_7JgvJZzaXLtMw8H2Gns1WKrXwd8e, READY, target preview, https://qorpera-bnuvcxzm6-qorpera-production.vercel.app (behind Vercel sign-in; built from the working copy as it was; the first try failed once with "Not authorized", the retry passed). Not live. Second preview after round 6 and the self-review: dpl_GSSodmo41ZnkWfLKP1UumtJfXYZb, READY, https://qorpera-axkw9kp6u-qorpera-production.vercel.app (Jonas: "Yes, new preview").**

Jonas, after the brick site: "think a little less on the lego blocks themselves, and a little more on the aesthetic
of LEGO as a brand. it's more about the image than the blocks." Then, on the logo page's posters: the text logos
"aren't that convincing, but the blue stamp especially is really good, and capture the essence of the qorpera
brand and aesthetic really well" (he sent the blue poster: flat blue, the crown, heart and star floating with soft
shadows, "Byg en virksomhed." in a chunky white face, "Agenterne gør arbejdet. Du bestemmer.").

**Rules now:**
- Every section is a poster: one flat field from the agent colours (blue `#0a84ff` first), the agents big and
  floating with a soft shadow, one chunky line, few words. White between posters.
- The chunky line is Titan One (Rodrigo Fuenzalida, SIL Open Font License 1.1), **served from our own site**:
  `public/fonts/titan-one-latin.woff2` (Google's Latin set, 10.7 KB, covers æ ø å) with its licence beside it
  (`titan-one-OFL.txt`), declared in `src/poster/poster.css` and preloaded in each page's head. No page calls
  Google any more (checked: no outside requests). Jonas said "Yes, download it" (15 Nov). The licence reserves the
  name "Titan": a changed version of the font may not be called Titan.
- Agents drop in and then float (a slow bob) while their eyes live (figures.js). Literal bricks are gone; only the
  Agentbox keeps its box with two lights, and Forsikring its plate.
- The header sits on the first poster and scrolls away with it; nothing switches on scroll.
- The logo stays today's signature until a text logo convinces Jonas (round 2 page:
  https://claude.ai/artifact/3B8E2BWWzEuMcejZUD7QXL).
- Pages are written by `~/work/lanes/site-bricks-20261115/make2.mjs` (sources in `parts/_poster.js`); style in
  `src/poster/poster.css` over `src/bricks/bricks.css`; script `src/poster/poster.js`.
- **Round 6 (Jonas on the preview, 15 Nov):** "directionally this is right. I really like the header for the home
  page. I like the pink too, but it's not contrasting enough as a follow up when the agents are just grouped the
  exact same way on the right. We don't need the sound button. the cursor and writing of the hero is also
  unnecessary. Let's do the pink as the header for the platform page. the cards do get repettitive in this way
  though. The sections shouldn't be these rounded cards. if we could make a more coherent visual for the
  interfaces/features I would be happy." Done:
  - No sound button, no typed headlines, no caret anywhere.
  - Home after the blue hero: the team stands in one line on white, each with its job under it (a different picture
    from the hero's cluster).
  - Platform hero is pink (its cast swaps the pink heart for a blue moon).
  - **No rounded section cards.** Sections are full-width colour bands or plain white: the three products are one band
    of three fields edge to edge; promises are plain words under a line of colour; Byg sammen is a gold band; the deal
    and the questions are plain white.
  - **The features are one stage** (`.feat`, `data-features`, `features()` in `src/poster/poster.js`): one band whose
    colour follows the part on show (Mail blue, Regnskab green, Hjemmeside sky, Overblik ink), the four parts as tabs
    on the left with their agents, and on the right the agent big beside its line over its screen. It plays the four
    in turn when it arrives (a thin bar under the tab shows the time), rests on Overblik, and a tab plays that part.
- **Self-review to 9/10 (Jonas: "go over these pages youself, actually look at them, score and critique them and
  iterate a couple of times"):** every section captured at 1440 and 390 (`cap-all.sh s1|s2|s3` in the lane), scored and
  fixed three times. Scores went home 7.5 → 8.5 → 9, platform 8 → 8.5 → 9, Agentbox 7 → 8.5 → 9, Forsikring 7 → 8.5
  → 9. Fixed on the way: unreadable small lines on the gold and pink fact tiles; product heroes now two columns like
  the other heroes; the product band's three pictures at one height, with agents on the Agentbox; the working stars
  no longer cover big faces; the deal had no space under the gold band; phone deal captions ran together; a class
  clash (`.lead` on a figure took the paragraph style: figures now use `.lead-fig`); the tab timer is an inset line.
- **Polish round (Jonas: "Yes, polish it").** One independent design reviewer (Opus) read every section at 1440 and
  390. Fixed: agents no longer cover headlines on a phone (they sit under the line there); small row icons sit in
  their rows; the deal and the questions are posters too (gold with a pink crown, pale blue); the deal's steps fill
  from the bottom so a part-filled step never cuts its label; amounts never break before "kr"; the toy baseplate
  under Forsikring is a soft white slab with no studs; facts on the product pages are colour tiles; one rhythm of
  48-96 px between sections; body text weight 500; the phone header keeps the three product links in a second row;
  promise cards put their line right under the headline. Kept on purpose against the review: the crown on the
  platform page's closing signature (Jonas chose that lockup on 14 Nov), agents in different colours (in the app
  each company picks its agents' colours), and the eyes that turn into arcs or dots (that is the app's own act code:
  happy, working).

# Qorpera, built from bricks (2026-11-15)

**Status: local only, on branch `design/bricks-2026-11-15` (off master f7141bd). Nothing committed, pushed or
deployed. A commit, a preview deploy and the live deploy are each Jonas's call. Not checked: a real `vite build`,
Safari, Firefox, a screen reader.**

Jonas, 15 Nov 2026: "i've finally landed on the qorpera brands identity. we are the lego of agents and companies.
I would like you to rethink the marketing website and branding completely from that perspective". It grew out of
the trailer work the same day: "we are more like legos, but instead of building a lego house, you are building a
company", and the approved 45 s brick trailer (bricks = parts of the business, agents in contrasting colours on
them, everything stacks into a company, white logo on flat blue). Brand book: https://claude.ai/artifact/PZSWr42CcJFcJGwqR17fRv

**The system (rules every page follows):**
- Three pieces. A **brick** is a part of the company (Mail, Regnskab, Hjemmeside, Brand...). An **agent** stands on
  its brick: the app's real figures, run by the app's act code (`src/bricks/figures.js`, a copy of `src/site/figures.js`
  that takes the colour from `data-c`). The **idea** is an ink brick at the foot of every build; on the site it is a
  real field.
- Our brick, not a toy's: one stud is the unit, a brick is 1.5 studs tall, corners 0.2 stud, and its studs are half
  capsules (the rounded end of the agents' eyes and of the two lights in the mark). Lit top, shaded foot, soft shadow.
- Never the word LEGO anywhere (site, ads, films); say klodser. No round studs seen from above, no red-yellow-blue toy
  set, no minifigures.
- Colours are the app's eleven agent colours (`PALETTE` in `src/bricks/figure-data.js`). An agent never wears its
  brick's colour (Jonas called this critical in the trailer). Ink = the idea and the Agentbox. Paper `#f5f3ee` is the
  ground. Every page closes on flat blue `#0a84ff` with the signature in white. No sky, no clouds (Jonas, 15 Nov).
- What you act on is a brick: buttons carry two studs and press down.
- The locked marks are unchanged. Header = the company signature; the platform page closes on the crown-on-the-bar.
- Motion: a brick drops, squashes and clicks; an agent drops and hops. Each section plays one clip when it arrives,
  rests, and starts over when it returns (the hero keeps its last frame). Nothing is scroll-driven. Captions and the
  idea field type on sixteenths at 104 BPM with a light swing (the trailers' trademark).
- Sound: the one real finger snap (`public/snd/snap.mp3`, Freesound 751915, CC0) on every landing, off until the
  visitor presses "Lyd".

**Pages** (written by `~/work/lanes/site-bricks-20261115/make.mjs`; do not hand-edit the four HTML files):
- `/` Byg en virksomhed: the Lerhave build stacks itself beside the headline; Én klods ad gangen (idea, team,
  company); three kinds of bricks (Platform, Agentbox = stacked boxes with two lights, Forsikring = the plate under
  everything); the four promises, word for word from the old home; close.
- `/platform` Start din virksomhed (his line, 14 Nov): the build; four opened bricks (Mail: Kundeservice with its own
  address and one tap answer; Regnskab: bookkeeping read from the bank; Hjemmeside: the agent builds the page, "Sæt
  live" then "Version 3 er live."; the idea: Du sætter reglerne, with working toggles); Byg sammen (Maya's and
  Daniel's pointers place bricks); the deal as five falling bricks a slider fills (same steps, maths and words as
  before; must match /vilkaar); the eight Q&As word for word; close.
- `/agentbox`, `/forsikring`: still "På vej", only words Jonas has given (plus "Pladen under det hele").

**Claims to keep honest:** agents cannot move money (no refunds, no payments in the clips); the rules panel and
bookkeeping are shown as the idea of control, not as named features; nothing about Gmail, databases, payments or
Agentbox details. Old `src/site/*` files are no longer loaded by any page (privacy and terms use `public/legal.css`);
delete them in a cleanup once Jonas keeps this direction.

# The family: a home for the company, a page per product (2026-11-14)

**Status: five passes on branch `design/brand-family-2026-11-14` (14 Nov 2026), each on Jonas's words, the
later ones written under their own headings below. Built by Vercel as a preview three times. Read once
by an independent reviewer (see "What the code review found"), not deployed live. The words on the two new product pages are
placeholders until Jonas gives his own.**

Jonas: "let's move our focus to building the new website for qorpera with its new brand identity.
we will need to host more pages for the different products too, so we can have variance, with the
blue sky for the platform's page with the simpler minimalistic design for the agent boxes."
The new identity (decided the same day): the company's mark is the word with the square Q, plugged
into a black box with two lights; the box with two lights alone is the Agentbox's mark; the
platform keeps its crown on the blue tile as it is, and its page carries the crown sitting on the
box. Ink and paper are for the company and the things you buy and sign; colour and play belong to
the agents. The 2026-10-04 and 2026-11-11 rules below still hold on the platform page.

- **Four pages, plain HTML at the root of `landing/`** (Vite takes each as an entry, see
  `vite.config.mjs`; `cleanUrls` gives `/platform`, `/agentbox`, `/forsikring`):
  - `index.html` is now **the company's home**: the mark puts itself together (the box slides in,
    the word lands on it, the two lights come on), one line, and a door to each product. Each door
    is a rounded panel in that product's own mood and plays a short clip when it arrives.
  - `platform.html` is **the page that was the home page until today**, word for word. Only three
    things changed: the shared header and footer, a class on `<body>`, and the first screen, which
    is now a blue sky panel (rounded, like the film's sky under it, so the page reads as one day:
    noon, evening, night, dawn) with three flat clouds in the cast's own cloud shape.
  - `agentbox.html`: white, quiet, almost no words. The box with two lights wakes; under it the
    box is shown open, four sandboxes, and an agent drops into each.
  - `forsikring.html`: paper and ink. A policy with the company's mark rises and the seal (the
    box with two lights, in a ring) lands on it.
- **The header and footer are repeated in each page** (no include step, so the unbuilt pages can
  be previewed as they are). They were written by a small script kept outside the repo
  (`~/work/lanes/site-family-20261114/make-pages.mjs`); edit the HTML by hand from here on, or
  run the script again and check the diff.
- **`src/site/family.css` and `family.js`** load after `site.css` and `site.js` on every page.
  `site.js` brings the cast (still bodies, living eyes) to any page with `.fig[data-fig]`; it got
  two early returns so it does nothing on a page without the box or the film.
- **The marks are drawn without masks.** A gap (the Q's door, the notch where the p goes into the
  box, the two lights) is painted in the colour behind it, `--cut`. Set `--cut` wherever a mark
  stands on something that is not white. `--light` colours the two lights, `--agent` the capsule in
  the Q. This holds in older browsers and lets the parts move one by one.
- **Motion** follows the rule from 2026-09-26: the page scrolls the normal way; a section with
  `data-clip` plays when it arrives and resets when it has left; reduced motion rests on the last
  frame. Figures still only land and then stand still. Clouds drift slowly; they are scenery, not
  figures, and they are hidden on a phone, where the words fill the sky.
- **Class names:** `site.css` already uses short names inside the film (`.ln`, `.txt`, `.in`).
  A new class named `.ln` was clipped away by the film's rule. Check a new name against `site.css`
  before using it.

## Second pass, the same day: the brand in everything

Jonas after the first preview: "theres a LOTTTT of polish still needed ... the homepage is lacking,
the platform page needs work too"; "the sky shouldn't just be a card. it should stretch and cover
the header, and go to the edge of the page. the logo should be much bigger in the header too, and
the bottom visual/section should be replaced by an FAQ"; "sell the product better too instead of
the video/carousel with more sections highlighting what we've made"; then "move the crown so it's
not inside the composer, and make the composer look like a box when you haven't typed. let's think
about the brand and how we can bring it into everything".

**The rules the site now follows** (apply them to anything new):
1. **What you act on is a box.** Black, with the corner of the box in the mark (13 px on a button,
   22 px on the idea field), never a full pill. Buttons, chips, the idea field.
2. **A box that is ready shows two lights** at its right end: the idea field while nothing is
   typed (they turn into the send button once something is), the frames around the product
   screens, the machines on the company's home.
3. **Figures stand on a box**, feet on its edge, never inside it and never floating.
4. **Colour and play belong to the agents and the sky.** Everything else is ink and paper.
5. **What we show of the product stands in the box**: a black frame with two lights in its chin.

**The platform page now:**
- The sky is the page up there: edge to edge and under the header, ending in a bank of clouds that
  is already the white of the page. The top 150 px of it is one flat blue so the mark in the header
  can paint its gaps in that colour (`--sky-top`).
- The header rides on the sky, clear and white, with the mark at 58 px (40 px on a phone). Once the
  sky has scrolled away, `family.js` sets `.past-sky` on `<body>` and it becomes the white bar.
- The idea field is the box (rule 1 and 2); the Co-Founder stands on its top edge.
- **The film is gone from this page** (its code stays in `site.js`/`site.css` and returns early).
  In its place four sections, one thing each, in the app's own Danish words: the team hired by the
  Co-Founder and named by its work; an agent's own computer, live, with "Gå ind"; a tool an agent
  built, with a price you can move; a question with pictures to choose from. Each was checked
  against the released app (origin/master ca95bfd99, 14 Nov) before it was drawn.
  **Not shown, because it is not live:** company databases, a site's own address, Claude
  subscriptions, agents making pictures, Gmail/Drive/GitHub connections, payments. Check again
  before adding a section.
- The closing box with the team is gone; **questions and answers** stand there, all open, two
  columns. Every answer comes from `/vilkaar` and `/privatliv` or from what is live: change them
  together.
- The screens are drawn in em and the em follows the frame's width (`cqw`), so one drawing serves
  every width; a narrow frame keeps only the part the screen is about.
- **Every class in those sections starts with `x-`.** The first try used short names (`.bar`,
  `.scr`, `.app`) that `site.css` already owns; `.bar` broke the header.

**The company's home now** also has a second line under the headline, a section on our own machines
in Denmark (a rack of the box with its lights) and three short promises, each already in the terms.

**Decided by Jonas, 2026-11-14: qorpera.com opens on the company's home, and the platform is one
click in** ("Yes, company home"). Ads and links that should land on the idea box must point to
`/platform` from now on.

## Third pass, the same day: the screens are the real app

Jonas on the second pass: "dont like the investing sections visual at all. and a lot of the UI boxes are
outdated and have poor animation"; then, on the first redraw: "the hire animation is dead wrong, and the
flow is inaccurate to how it feels to start a company. look at how the actual platform works. the
'værktøjer' lies in interfaces too, and you can make better examples. same with what the agent is using
its computer for.. be more ambitious in the visuals"; "add more width to these sections, and mimic the
ratio of the photo here. the sidepanel should have the whiter color, and the divider (we can keep the
interfaces closed though)"; "when scrolling down, let's keep the sky look".

**Rule from this pass: a screen on this site is drawn from the released client, never from memory.** Read
`packages/web` (and the runtime's prompts) at `origin/master` and look at real screenshots before drawing;
what follows was read at ca95bfd99 on 14 Nov 2026 and from Jonas's own screenshot of the app.

- **Shape.** The frame is up to 1280 px wide (the sections' `.wrap` is wider than the page's text column)
  and the window is 1377 : 731. The side panel takes two fifths of the width, in the light grey the app has
  in Safari (#f6f6f7) with a line at its edge; 66 px figures to 16 px names; the Co-Founder stands on its
  card, which is blue when its thread is open. One em is 1/86 of the frame's width.
- **1 · How a company starts** (`#hold`). The company's name and "Starter Lerhave", then the Co-Founder's
  thread. The Co-Founder writes first: one sentence on what it understood and one question. While it works
  its own small figure stands in the thread (never a bubble). It hires the first four in the same breath
  (customers, market, strategy, look), **named by their work**. A hire is laid into the side panel like a
  card: in from the panel's right edge, a white light across it, the name written in, "Ansat i dag", and a
  moment later "Arbejder" with the green mark and three juggled stars. There is no hire card in the thread:
  the Co-Founder says in a few lines who it hired. Then the talk goes on, one question at a time. (The
  earlier clip had the member write first, a "Good idea, I hire a team" reply and figures dropping in with
  a coloured burst. None of that is the product.)
- **2 · The agent's computer** (`#computer`). A small dark window over the thread, top right, "Live"; over
  it "Gå ind"; then it fills the thread: "{navn} · Computer", "Live", "Skriv privat", the line that both can
  click and type, and the desktop 8 : 5 in the middle. The desktop is the real one: a light wallpaper with
  the agent's own figure as a faint shape, one dark dock (date, browser, files, terminal, clock). On it the
  agent runs Blender from the terminal and puts the pictures into the shop it is building in its browser.
  Both are true of the machines today (Blender 4.3 without a window, Chromium). **The computer has one
  pointer**: the agent moves it, and when the visitor comes in, the visitor's cursor is that pointer.
- **3 · Apps** (`#apps`), in place of "tools". Apps sit in the drawer under the company's name (four to a
  row: Postkasse, Medlemmer, Bank, then the agents' own) and **an app is a page of its own: the whole main
  area, no header bar**. Three of the platform's forms are shown: the thing on a turntable with its parts
  named (drag to turn, glaze chips, big facts, a hatched "?" for what is not known), three directions to
  choose between (full-height panels in their own colours, a poster, a palette strip), and the numbers
  (things to move, what one cup leaves, a waterfall, the month). The drawer is closed on the other screens.
- **4 · A question** (`#valg`). The agent's figure turns into a question mark in its own colour and its line
  reads "Venter på dig: …"; the question is a card in the thread ("{navn} spørger dig", "Spring over",
  pictures to answer by, "Noget andet…"). One click folds it into an exchange and the work goes on.
- **The cup is a real 3D picture**, not a drawn shape: `public/made/kop-*.webp` (a 36-frame turntable sheet
  and four glazes), made with three.js in headless Chrome by the lane's `render/` (`cup.js`, `render.mjs`;
  `kop-tracks.json` says where the handle is in each frame). 256 KB in all.
- **The deal** is now a black box with the same live sentence, a bar that shows what stays with you and
  the part that is ours, five amounts to try, and the five steps. The stairs with the Co-Founder as a
  handle are gone. The maths is unchanged and must still match the app and `/vilkaar`.
- **The header keeps the sky, and nothing switches.** The sky does not scroll: it is a fixed layer, shown
  only where the first screen and the cloud line are (`clip-path: inset(0)` on them, a fixed `::before`
  inside), deep blue at the top. The header is that same flat blue, so at the top of the page it cannot be
  told from the sky and what scrolls up goes in behind it. The line of cloud that ends the first screen
  (`.skyline`, the next element after it) is `position: sticky`: it comes up with the page, meets the
  header and stays under it for the rest of the page. Under it `.skyblur` softens what scrolls in behind (a
  3 px blur that fades out). No script, no class on `<body>`, so nothing can jump. Two tries before this
  were wrong and Jonas said so: a header that turned white, then a second cloud edge fixed under the header
  that cut across the sky ("the header transition as you scroll down is obviously broken"). He also asked
  for the line to be very thin ("the clouds are really thick, let's make them super thin, and probably add
  a very slight blur as you scroll"). (This replaces "it becomes the white bar" above.)
- **The figures are the app's, not drawings of them** (Jonas, holding the page beside the app: "the working
  animations are wrong too ... the active badge and some of the colors are too"). The first try used flat
  pictures and a made-up loop of stars. Now:
  - the bodies are the app's artwork painted by the app's own painter in each figure's own shade
    (`public/cast/v3/*.webp`, made by the lane's `figures/paint.mjs` from the client's `motion-model.js`,
    `light-field.js`, `avatar-appearance.js` and `status-2d-v1`), with the eyes left off;
  - `src/site/vendor/figure-acts.js` and `at-computer-motion.js` are the client's own files with the types
    stripped (esbuild; the header of each says where it came from). They say what a figure does: an idle
    figure's eyes, the three stars it juggles while it works (from shoulder to shoulder, a trick every eight
    beats), its eyes on a screen while it uses its computer, the "?" it becomes in its own colour, the
    cheer. **Never edit them here; take them again from the client.**
  - `src/site/figures.js` is the small part the client keeps in `figure-motion.ts`: it puts each frame's
    pose on the page (the body's transform about the feet, the drawn eyes, the stars, the small effects),
    at the client's own pace (0.85) and with its star colours;
  - the side panel is measured from the client's styles, one em to 12 px there: the green mark is 15 px with
    a 2 px ring at the figure's lower right (22 px with a 3 px ring on the Co-Founder), a live line has a
    wave of dark ink through its letters, the name sits at the top of its row.
  The cast is the kind a real company gets: heart, planet, star, acorn and cloud, each in its own shade.
- **The platform's first screen** (Jonas, 2026-11-14: "'Fra idé til virksomhed.' to 'Se din ide flyve'.
  remove the crown completely from the hero section, it doesn't fit. then move the box up slightly. let's
  also cut down on the number of examples, and pack them as clouds"; then, the same day, "'Se din idé
  flyve.' to 'Start din virksomhed'"). The headline is now **"Start din virksomhed."**, on this screen and
  on the platform's door on the home. No figure stands on the box there any more, so rule 3 is
  not shown on that screen. Four kinds of business stay (Webshop, Café og restaurant, Håndværk, App eller
  software: `data-only` on `#types`, read by `site.js`), each drawn as a small white cloud that drifts a
  little. Each cloud has its own puffs (`--x`, `--r`, `--y` per puff in `family.css`): a wide cloud needs
  three, with a tall one in the middle, or it reads as a pill with a bump (Jonas: "while the webshops cloud
  looks good, the others need work"). A new or longer word needs its own puffs. They are the one control on the site that is not a box. The page's description in `<head>`
  still says "Fra idé til virksomhed" (it comes from `src/brand.js`); ask before changing the brand line.
- **A phone** shows the first screen as two halves, one over the other (hires above, the Co-Founder's
  words under them); the other screens keep only the main area.
- `platform.html` is still written by the lane's `make-pages.mjs`: the side panel, the composer and the
  cursor are written there once (`<!--RAIL …-->` in `features.html`).

Checked in Chrome on 2026-11-14 at 1440 and on a 390 phone, frame by frame for each clip, with reduced
motion (every screen rests on its last frame; a working figure rests looking up at its three stars, as in
the app), no console errors. **Not checked:** Safari, Firefox, a screen reader, a real `vite build` of this
pass (it now has three more modules under `src/site`), and the page with scripts off.

## Fourth pass, the same day: the company's home is the brand as a thing

Jonas had called the home "lacking" and asked to "go much deeper into how to best brand and present the
company"; after the platform page he said "Yes, the home". It was a large still mark, a headline and three
stacked cards, with the old cast on the platform's card.

**The idea.** In the mark the word stands on a long black box with two lights. On the home that box is a
real object and **the agents stand on it, where the word stands in the mark**. Ink, paper and the box are
the company; colour and play are the agents. So the first screen is the whole brand in one picture.

- **The box is a 3D picture**, made by the lane's `render/box.js` (three.js in headless Chrome, like the cup):
  `public/made/boks-lang*.webp` (the signature's long box), `boks*.webp` and `boks-dag*.webp` (the Agentbox's
  box, on dark and on white), `reol*.webp` (five long boxes stacked: our own machines). Each has a lit and an
  unlit picture (`-slukket`): the lit one lies over the unlit one (`.lit3d`), so the lights can come on and
  blink like the figures' eyes without drawing anything in CSS. 122 KB in all.
- **First screen** (`.hm-hero`): the headline and line as before, one button to the platform, and the long box
  with six of the app's figures on its top (`figures.js`; two of them juggle). The box rises, its lights come
  on, the figures land one after another from the middle out. The feet line is taken from the render (it runs
  from 25 % down the picture at the left to 21 % at the right): render again and those numbers move.
- **Doors.** The live product is wide: its sky, a thin line of cloud at its foot, the headline of its own
  page ("Start din virksomhed.") and **the app's side panel in the box**, with the team at work (the same markup
  as the platform page's first screen; `.x-mini` gives it its own em). The two products that are on their
  way are half as wide, side by side: the Agentbox's real box on dark, the policy and seal on paper. Both
  still say "På vej" and nothing more.
- **Our own machines** is the stack of long boxes; the lights come on one box at a time (the lit picture is
  uncovered in five steps; the steps are the lights' places in the render).
- **The close** is the signature, large, putting itself together when it arrives (it used to open the page).
- The Agentbox page got the same real box, and the app's figures in its four sandboxes.
- The old cast (`.fig`, `public/cast/*.png`) is on none of these pages any more; `site.js` still carries its
  code for the film. Do not use it in new work: use the page maker's `figure()` (the app's figures).

## What the code review found (14 Nov 2026)

One independent reader went through the pull request's diff. No blockers; thirteen points, all fixed in
the commit after it. The ones worth remembering for later work here:

- **A clip that stops when the tab is hidden must start again when the tab comes back.** The observer only
  fires when the screen crosses a threshold, and coming back to a tab crosses nothing. `family.js` keeps
  whether the screen is in view and starts the clip again on `visibilitychange`.
- **A drawn layer over a control takes taps.** The clouds' puffs are a pseudo-element that reaches 46 px above
  the button; without `pointer-events: none` a tap in the sky above a cloud pressed it.
- **A value for a phone must stand after the value it replaces.** `.platform { --bar-h: 73px }` in an early
  media block lost to the later `.platform { --bar-h: 97px }`, so the platform's phone header was 24 px too
  tall. And `scroll-padding-top` on `html` does not see a variable set on `<body>`: the platform sets its own
  (`html:has(body.platform)`), so a jump to `#priser` stops under the header and its line of cloud.
- **Measure, then write.** The figures' shared loop reads every figure's size first and poses them after, and
  the turntable reads its label places before it moves a dot: one layout a frame. The figures on the home's
  box carry no `filter` (it was re-drawn every frame).
- **A live line's ink runs only while its screen is on** (`is-live` on the root, set by `runFigures`).
- **Old Safari (15) has no container units.** The screens' em falls back to the window's width, and a narrow
  window drops the side panel (`@supports not (container-type: inline-size)`): plainer, but nothing is cut off.
- The fee sentence has a spoken twin (`#pay-live`, `aria-live`), written once for the amount that was picked.
- Six figures fit the home's box down to 320 px (`--s` falls with the width). The header's focus ring is white
  on the sky. The steps that are lit for the resting amount are lit in the HTML too. Rules and script for
  elements that no longer exist (`.abox`, `.crew`, `.bay .fig`, the old cast's no-script lines) are gone.

Not done, and to be decided by Jonas:
- **The words for Agentbox and Forsikring.** Both products are ideas. The pages say only what
  Jonas has said about them ("like a NAS, with sandboxes for agents instead of storage"; "insured
  against agents' mistakes"), carry "På vej", promise no date, price or feature, and collect no
  addresses.
- The build has only been run by Vercel, for the previews (it passed). Safari, Firefox and a screen
  reader have not been tried.

Checked in Chrome on 2026-11-14, desktop (1240) and phone (390): no console errors on any page;
reduced motion rests on the last frame; with scripts off every figure, light, policy and mark is
there (`nojs.mjs` in the tools folder); Tab walks logo, products, log in, the three doors, footer,
with a visible ring on each door. The privacy and terms pages got the mark in place of the plain
name at their top (`public/legal.css`: its gaps take the page's own colour, so it holds on their
dark version); their text is untouched.

# The lower half, redrawn (2026-11-11)

Jonas: "redo the marketing website, especially the bottom half. You can do a lot better designs
than that. I still prefer minimalistic designs, but show some of the Qorpera identity." The
headline, the box and the film stand as they were. Everything under the film is new, and the
figures on the page now have living eyes, as in the app. The 2026-10-04 rules below still hold
(minimal, plain Danish, no coloured headline words, sell the destination).

- **Figures (`.fig[data-fig]`).** A still body with living eyes. The body is the product's own
  artwork without eyes (`public/cast/<id>-body.webp`, made by `scripts/make-cast-bodies.mjs` with
  the product's `avatar-appearance.js` and the blank face plates). The eyes are the roster's white
  capsules, placed with the geometry from `motion-model.js`, and `site.js` moves them: a quick
  flick to a look, a hold of its own length, blinks on a separate irregular clock. **Bodies never
  nod, hover or breathe, and eyes never follow the pointer** (Jonas, 2026-09-02). A figure may
  look somewhere for a reason (the box takes focus, a number lands). A figure may *land* (fall,
  squash, settle) as an entrance; after that it is still. The film keeps the plain PNGs: it
  depicts the product.
- **The Co-Founder lands on the first box** when the page opens, a short fall so it never
  crosses the line above it.
- **The film's sky is a rounded panel** on the white page (a small margin each side), like the
  card and the box under it, so the night no longer ends on a full-width line. A fade into the
  page was tried first; two reviewers both read its night version as a muddy band.
- **The deal is one live sentence and one slider** (`#calc`), in place of the five black bars and
  the dark drawing. The sentence is the copy Jonas approved, made live: "Sælger du for **X** på en
  måned, betaler du **Y**. Det er **Z %** af dit salg." (words grey, amounts ink; at nothing sold
  the last line is "**Gratis**, indtil du sælger."). The share of the whole month is said as
  loudly as the amount, because that is the part that falls.
  - The slider's track is **the five steps drawn as falling stairs**, near to scale (the 0,2 %
    step is 2 px so it can be seen), and **its handle is the Co-Founder**, standing on the step the
    month has reached; it takes a small hop from one step to the next. Steps reached are ink, the
    rest grey, and the rates under them follow. A real `<input type="range">` lies over it all
    (keyboard, touch, screen readers), with a clear thumb where the figure stands.
  - The first and last step are half a handle wider than the others, so the figure always has a
    whole step under it and the step edges still fall on exactly 100.000, 250.000, 500.000 and
    1 mio. kr.
  - A clip plays **once** when the slider comes into view: the film's cursor takes the
    Co-Founder at 0 kr, walks it to 50.000 kr and then 150.000 kr (one step down), lets go and
    leaves. It plays again on a later visit, and **stops for good when the visitor takes the
    slider** (see "Who holds the slider").
    No loop here: numbers that keep changing are hard to read (the film is the part that loops).
    It rests on 150.000 kr → 12.500 kr, 8,3 %: an amount a new company can picture, and already
    past the first step. Reduced motion shows that frame.
  - At rest two small marks beside the Co-Founder say it can be moved; they go at the first
    touch. A rate under the steps is also a target: a click or tap takes the Co-Founder to the
    middle of that step.
  - **Who holds the slider** (from the code review, each checked with real mouse, key
    and touch input): a mouse press, a value key or a changed amount takes it, and whatever was
    moving it stops at once (the clip, a glide to a rate). On a touch screen **only the handle
    takes a touch**; the steps let a finger through, so scrolling the page across the card moves
    nothing, and a tap on the steps walks the Co-Founder there. If a touch on the handle turns
    into a page scroll, the amount goes back to what it was (a clip that was playing starts
    again). An arrow key goes to the next amount the sentence can show (the slider's own 1000
    positions are finer than that). Reached with Tab during the clip, it settles on the example.
  - On a narrow screen (≤ 520 px) the sentence always has the same four lines, so the slider
    never moves under the finger while the amount changes; rates not yet reached use the darker
    grey there (the light one is too faint at that size).
  - The lead now ends "…får vi en lille del **af salget**": under "Vi investerer i din idé",
    "en lille del" alone could be heard as a part of the company. The steps and the maths must
    match Settings → Company in the app and `/vilkaar` (2 mio. kr in a month = 29.500 kr); change
    all three together. The fine line stays. No button in this section: the box follows directly.
  - Tried first and dropped after an independent review: two big numbers side by side with a
    round thumb. It read as a stock calculator, showed the cost as loudly as the sales, and had
    lost the falling picture.
- **The close** (`#byg`): "Hvad skal vi bygge?" (the Co-Founder's own first line in the film) and
  the box again, with the film's team standing on it: Bo, Freja, the Co-Founder in the middle,
  Dagny and Astrid. They drop in when the section arrives, the Co-Founder first (no fading in: a
  half-seen charcoal planet read as a grey ghost), and it plays again on every visit. The page
  ends where it began. Both boxes run the same `composer()`.
- **Footer:** wordmark, the line, Privatliv · Vilkår · Log ind, ©. The legal pages resolve since
  2026-10-21, so they are linked now.
- **Phones:** the sentence wraps by clause, the rates stand in one row and only the step in play
  says its range; the team stands at the left of the box, like the Co-Founder on the first one,
  clear of the send button.
- **Not done:** the cast keeps the site's colours. The app's new colours and its six new figures
  (10 Nov) are not on the site; changing them means new art for the film too.
- Checked on real screenshots at 320, 390, 820, 1024 and 1440 px, with reduced motion, with a
  real mouse drag and the keyboard, and frame by frame for each clip; two independent design
  reviews on the screenshots in between (7/10 craft both times; what both disliked was fixed).
  An independent code review before the merge found no blockers and a list of real defects,
  most of them on phones (stacked captions took the taps for the rates, a scrolling finger froze
  the clip, a glide could not be stopped, the no-script crown was hidden in the built page); all
  fixed. If a body picture cannot be had, the figure falls back to its whole PNG.
- **Left for Jonas, because it is approved wording about money:** both reviewers thought "op til
  250.000 kr" can be read as 5 % of everything up to 250.000 ("de næste 150.000 kr" says the
  step), and one thought "ekskl. moms" can be read as "moms comes on top" (it does: `/vilkaar`
  says "plus moms", so the sentence's amount is before moms). The labels and the fine line are
  unchanged. Safari was not looked at (no access): the eyes are plain CSS
  transforms, and the figures' shadows sit on the body image so a blink repaints nothing else.

# Prices are the good will plan (2026-11-06)

Jonas replaced the three plans: the section now says "Vi investerer i din idé.", that you borrow
our servers and computer power free, and shows the five falling steps of monthly sales (10 %, 5 %,
2 %, 1 %, 0,2 %), drawn to scale, then the deal drawn at the bottom. Jonas's words: "just say how
they get to lend our servers and compute for free as investment in some great way, and add a
visual component at the bottom". The steps must match Settings → Company in the app. The Danish
name of the plan is not chosen yet, so it stays off the page. /vilkaar states the same steps in the
wording Jonas approved; change the two together.

# Review loop on the landing page (2026-11-06)

Jonas asked for the review loop from the app's wall on this page too, and said "ship it" after
four rounds (Opus and Codex scoring real screenshots beside Durable, Polsia, Sintra and Linear).
The direction below stands. What changed: the film ends on the open shop with orders coming in,
the code screen is a customer's checkout, "Du sover" shows by the clock late at night, the headline
is larger and the film starts in the first view. The line under the headline is now "AI bygger og
driver den sammen med dig. Gratis at komme i gang." Kept on purpose, though both reviewers pushed
against it: that line stays between the headline and the box.

# Privacy policy and terms (2026-10-21)

Enable Banking's production app form needs a privacy policy and terms link, and the
old Next.js /privacy and /terms pages stopped resolving with the redesign (their
April text described the old AI-Check product). Jonas: "write them". Two static
Danish pages in `public/`: `privatliv.html` and `vilkaar.html` with `legal.css`.
`vercel.json` gets `cleanUrls` (so /privatliv and /vilkaar serve the files ahead of
the SPA rewrite) and permanent redirects /privacy → /privatliv, /terms → /vilkaar.
Plain everyday Danish, no framework, light and dark. Content changes need Jonas.

# Current approved direction — "Fra idé til virksomhed" (2026-10-04)

Jonas asked for a review of the live page and simpler ways to sell the
platform (2026-10-04). Out of three directions he took the prompt-first one and
refined it over five rounds (mockups A2–A6 in `../.artifacts/2026-10-04-simpler-site/`,
untracked) before saying "update the website to this one". It replaces
"Start med en idé". Everything below this section is history.

- **Entry:** `index.html` (markup), `src/site/site.css`, `src/site/site.js`.
  No framework, as before. `vite.config.mjs` still fills the title and og:
  tags from `src/brand.js`.
- **Three parts, in this order:** (1) one destination line, "Fra idé til
  virksomhed.", with "Byg din virksomhed med AI. Gratis at komme i gang." under
  it, then the composer, then the kinds of business; (2) the product film;
  (3) the prices. Nothing else. Jonas's rules from the rounds:
  - **Sell the destination, not the workforce.** The company we build, never
    "a team that works for you". The film, its step labels ("Din idé · Vi
    bygger · Din virksomhed") and the prices follow this.
  - **Minimal, for ordinary people.** No lead paragraphs, no coloured
    headline words (the blue second line was removed on request), plain
    everyday Danish. Let the product speak for itself.
  - The composer stays in section 1, directly under the headline.
- **The composer grows like the web client's** (`platform/packages/web`,
  `conversation.ts` `#autosize` and `.composer-shell.is-expanded`): a one-line
  pill until the text wraps or a file is attached, then the field takes the
  full width with + and send in a row underneath, up to five lines (132px), then
  it scrolls. Enter starts, Shift+Enter makes a new line (never while an input
  method is composing). The placeholder writes out short company ideas until
  someone types or picks a kind.
- **Attachments are built but switched off** (`data-attach="off"` on the box;
  Jonas, 2026-10-04): + for images and files, drag and drop and paste, thumbnails
  or name + size with an ×. The app cannot receive files yet, so they would be
  dropped silently. Switch them on (`data-attach="on"`) together with the web
  client's upload hand-off.
- **Kinds of business** under the composer: Webshop, Marketingbureau, Café og
  restaurant, Rådgivning, Håndværk, App eller software. Picking one sets a
  matching example; picking it again clears it.
- **The app hand-off is not built yet.** The composer links to
  `app.qorpera.com/?ide=…&kind=…` and the price buttons to `?plan=…`; the web
  client reads none of these yet. Until it does, what people type does not
  arrive. The kind is `kind`, not `type`: the client's `auth.ts` strips a
  `type` parameter after a sign-in callback.
- **The film** is one replica of the web client (same measurements as before)
  playing one evening, night and morning: the idea is sent, the Co-Founder
  hires four agents, the group chat fills while each agent's computer opens
  beside it, and in the morning "Godmorgen! Din virksomhed er klar til at åbne."
  with the approval card, approved by a cursor. The sky behind the window
  carries the time of day. It **loops while on screen** (holds the approved
  frame, fades, starts the evening again) and resets when it leaves. The three
  step labels under it are **buttons that replay from their beat**. Reduced
  motion shows the last frame (or the end of the clicked beat). Phones get a
  single column without the rail; the computer slides up over the thread.
- **Prices:** three big cards, each with who it is for ("Til den første idé",
  "Til en virksomhed i gang", "Til en virksomhed døgnet rundt"), the price, a
  "Vælg …" button and plain features from the approved plan list. **No
  computer-hour lines** (Jonas); Standard keeps the approved relative line as
  "Over 3,5 gange så meget computertid". Amounts unchanged (185 / 630 /
  1.592 kr/md).
- **Footer:** wordmark, one line, ©. No legal links until `/privacy` and
  `/terms` resolve on qorpera.com.
- **System fonts only.** Danish copy throughout ("i gang" in two words).

# Previous direction — "Start med en idé" (2026-09-28)

Jonas asked for three new designs "however you would sell the site the best"
(2026-09-26), picked the third ("Én sætning") and refined it over many rounds
before saying "let's update our website to this" (2026-09-28). It replaced the
V24 React page as the live site; "Fra idé til virksomhed" replaced it on
2026-10-04.

- **Entry:** `index.html` (markup), `src/site/site.css`, `src/site/site.js`.
  No framework. The V24 React sources in `src/*.jsx` are no longer loaded; they
  stay in the repo for reference and rollback. `vite.config.mjs` still fills
  the title and og: tags from `src/brand.js`.
- **The page is the ad's story as a normal page.** Each section plays one short
  clip of the real web client when it scrolls into view, and resets when it
  leaves, so it plays again on every visit. No scroll-driven animation, no
  replay buttons, no confetti.
- **Order:** Start med en idé (hero, buttons under the headline) · Qorpera
  bygger teamet · De taler sammen · Byg med venner · Agenterne arbejder
  parallelt / Én computer hver · De arbejder hele natten / Og om morgenen er
  det leveret · Ved solopgang er arbejdet klar · Du træffer de store valg ·
  Kl. 10.00 Butikken er åben · the cast, lockup, "Virksomheden, der bygger sig
  selv.", the "Hvad skal I bygge?" box and the three plans.
- **Show, don't tell.** Headlines only; no explanatory paragraphs under them.
  A card shows what it asks for (the approval card shows the shop preview and
  the 5.000 kr campaign), never a message describing it.
- **The replica follows the web client's own measurements** (rail #E9E7E6,
  header #FBF7F4 48dp, bubbles #EDEDF0 / #0A84FF 16/21, composer "Besked…",
  approval pills amber/green, computer panel "{navn} · Computer"). Rail
  subtitles "Arbejder"/"Skriver" with the ink wave; now and then an agent
  turns into its writing dots. People's messages sit right in blue, agents'
  left in grey. The member is Daniel Mayers; Maya and Alex join as friends.
- **Cast:** `public/cast/*.png` are the V24 figures recoloured with the
  product's own `avatar-appearance.js` to the app-ad colours (green acorn, blue
  rocket, coral flame, charcoal planet, grey ghost, teal heart); the crown is
  the untouched `/avatars/crown.png`. The planet's eyes were re-composited from
  the original, because the recolour greyed them. The immutable V24 assets in
  `public/avatars`, `public/v24` and `public/brand` are untouched.
- **Plans and amounts are unchanged** (185 / 630 / 1.592 kr/md, 74 / 286
  computer hours / whole month). No download button: the desktop app is gone;
  every call to action goes to app.qorpera.com.
- **System fonts only** (no third-party font host). Danish copy throughout.

# Previous direction — V24 (2026-08-31)

## Design polish pass — 2026-09-02

Jonas asked for a UI and design pass over the live V24 site, redesigned "as
you would", with the Grok Bot page (x.ai/bot) as a reference. The work lives
on the branch `design/polish-2026-09-02`, uncommitted and undeployed until he
says so. The approved assets — avatars, wordmark, trailer, hero crown, the
plans and their amounts — are untouched. This section supersedes the
2026-08-31 friends composition and the older "header does not stick" rule;
everything else above still holds.

- **New file `src/polish.css`**, loaded last. It overrides by cascade order,
  never `!important`. One rhythm for every section head (`.p-eyebrow`, then an
  H2 at clamp(40px, 4.6vw, 64px), then a 19px lead), pills for every call to
  action, and a sticky header that draws its hairline only once the page has
  scrolled (`data-scrolled` on `.site-header`, set in App.jsx).
- **New file `src/Sections.jsx`**: `HowItWorks` (#how), `Jobs` (#jobs), `Faq`
  (#faq) and the `useReveal` hook. Reveal fires once per `[data-reveal]`
  element via IntersectionObserver; reduced motion shows everything at once.
- **Sådan virker det**: three scenes, one claim each — write to agents like
  colleagues, several agents work at once, you approve before anything is
  sent. Each scene is a warm grey panel with one product vignette and ONE
  avatar at scale peeking in — the composed-scene direction from 2026-08-31,
  never a row of every avatar. Vignettes are static; no bar advances.
- **Giv hver agent et job**: the agents-with-example-jobs picker asked for on
  2026-08-31. Six chips (the V24 roster), one panel: avatar at scale, a
  summary and three example tasks. The copy stays in the register of drafts
  and follow-ups; nothing claims a finished outcome.
- **FAQ**: six questions. Every answer restates something the page already
  claims (own computers, drafts and approval, machines in Denmark,
  computer-hour pricing, free trial, Mac with Apple Silicon). Do not add an
  answer that introduces a new promise.
- **Byg med venner** is now copy on the left (eyebrow, heading, one lead line)
  and the team in a warm panel on the right. The floating heading is gone.
- **Agent computere** gained a lead paragraph and three facts lifted from the
  pricing copy (works while your computer is off, computer and mobile,
  machines in Denmark). The Region/Modeller rows stay removed.
- The pricing head reads "Betal for computertimer." over "Ikke per agent…".
  Plans, amounts and badges are unchanged.
- Footer: lockup plus one line, a link for every section, Download and
  "Se traileren", a © line with København. `/privacy` and `/terms` are NOT
  linked: the SPA rewrite in the root `vercel.json` answers them with
  `index.html`, so the legacy legal pages do not resolve on qorpera.com.
- Fixed a dangling selector in `styles.css`: `.section-heading > p,
  .compute-copy > p,` had merged into the `.product-section` rule and gave
  every paragraph in the computer column that section's padding.
- Nav: Produkt · Sådan virker det · Agenter · Priser · FAQ (the phone menu
  adds Computere). Section ids in order: product, how, friends, compute,
  jobs, company-file, priser, faq.
- Verification note: headless Chrome's `--window-size` floors the viewport at
  500px, so phone screenshots taken that way are cropped, not overflowing.
  Use DevTools-protocol device emulation (or the browser pane) below 500px.
  At a true 390px the page has no horizontal overflow.

### The cast — vector characters (2026-09-02, later the same day)

Jonas liked the polish pass but wanted the agent cards "animated much better",
admired the Grok Bot avatar animations, and asked for our own animated vector
characters that fit a gamified company-builder — not copies. The answer lives
in `src/characters/Character.jsx` + `characters.css`:

- **Same cast, new medium.** The seven V24 identities (crown, rocket, flame,
  acorn, planet, heart, ghost) are redrawn as flat vector bodies with soft
  radial shading, in the colours sampled from the approved renders. Bodies are
  drawn upright in a 100-unit frame and tilted by the exact angle the
  product's eye rig measured for that figure, so the product's eye coordinates
  land on the face unchanged.
- **Driven by the product's own motion model**, not a new one. The body
  rhythm, entry spring, working-gaze saccades, blinks, hover reaction and the
  writing form (body gathers into one dot, splits into three) all come from
  `public/avatars/motion-model.js` / `motion-visuals.js`. A vector character
  on the site therefore moves exactly like the same character in the app.
- **Stage extras, marketing only:** eyes follow the pointer on interactive
  instances; `enter` drops the figure in from above with a landing squash and
  three dust puffs; a click makes it hop; each figure has one signature prop
  (rocket exhaust, flame flicker, an orbiting moon, a heartbeat ring, crown
  sparkle, a tipping acorn cap, ghost wisps). Still figures (the chips) hold
  every prop; offscreen, hidden-tab and reduced-motion stop everything.
- **Where it is used:** the "Giv hver agent et job" card (interactive, drops in
  on every selection), its chips at 26px, and the three "Sådan virker det"
  scenes; the approval scene cycles its copywriter through working → writing.
  Product-UI mock-ups (the shell, the roster row, the vault tile, the computer
  scene) keep the V24 PNG renders on purpose: they depict the product.
- **Doctrine kept:** nothing animates work completing; the characters breathe,
  look, react and wait. The V24 PNGs, wordmark, trailer and hero crown are
  untouched.
- Verification: fresh-load CDP check shows no console errors; the pane's
  console can show stale hot-reload errors after a ref is added — reload.


### The cast, second pass — traced vectors from the visual workspace (2026-09-02, night)

Jonas rejected the hand-drawn vector characters ("the heart is fine, the rest
suck"). The cast is now the Vector design section of the avatar visual
workspace (`Qorpera_Base-step2/.artifacts/qorpera-avatar-assets`, README →
"Vector design"), which he approved figure by figure after several rounds:

- **Same scripts, not a port.** `public/avatars/vector-figures.js` and
  `vector-rig.js` are copies of the workspace files (source of truth is the
  workspace; copy after every change and note the cache revision at the top of
  `vector-baked.js`). `public/avatars/vector-baked.js` holds the outlines
  traced from the approved 512 px renders — path, points, smoothing — so the
  site never traces. `src/characters/Character.jsx` is a thin React wrapper:
  it builds the figure from the baked trace in the site's V24 colours, mounts
  the rig, and adds only the drop-in landing and the click hop.
- **Rendering rules learned the hard way.** Jonas's browser drops SVG `mask`
  and ignores a `clip-path` nested inside another clipped group; Chrome hides
  both. The build uses single-level clips only, no masks, no transforms inside
  clipPath children, and blur filters with an absolute `userSpaceOnUse`
  region. A Chrome screenshot is not proof for this work.
- **Structure measured, not guessed.** The planet's ring was fitted to
  brightness profiles down the render (band 57–70 units left and centre, 52–65
  right; a −4.8° ellipse centred at 52.3, ry 11.5, 12.5-unit tube); its front
  half is an open arc so the back can never mark the sphere. The acorn's rim
  crease is an ARCH (37 units at the centre, 47 at the sides), subtle: cap and
  nut one brown, a narrow crease, a short shadow.
- **The agents have Danish job titles** (2026-09-02, Jonas): Projektleder,
  Markedsanalytiker, Bogholder, Marketingansvarlig, Kundeansvarlig,
  Webudvikler. The acorn changed job as well as language (Jonas, 2026-09-02):
  it was the Copywriter and is now the bookkeeper, so its summary, its three
  example tasks and its line in the product shell are about bilag, fakturaer
  and moms rather than writing. Changed in both places the six appear — the agents section in
  `src/Sections.jsx` and the product shell in `src/ProductPreview.jsx`,
  plus the computer owner label in `src/App.jsx` — so the page speaks one
  language. English left in their copy went too ("shortlist" → "en kort
  liste", "et brief" → "en stor opgave" / "en kort beskrivelse"). The
  department layer of the shell (Product / Business and their "Product Lead"
  and "Business Lead") is still English and still to be decided.
- **"Sådan virker det" is removed** (2026-09-02, Jonas). The three scenes
  and their vignettes are gone from `src/Sections.jsx`, with their styles,
  and the agents section ("Giv hver agent et job.") takes their place in the
  page order: product shell → agents → friends → computers → the company
  file → pricing → FAQ. The nav is Produkt · Agenter · Priser · FAQ.
- **The outline quality is the thing to check first.** The figures are baked
  traces (`public/avatars/vector-baked.js`, regenerated in the workspace).
  A coarse trace with a two-segment corner test drew the crown's rounded
  tips as hard corners with overshoot — spikes along every edge at hero
  size, reported many times before it was found. Measure with
  `getPointAtLength` at a 0.35-unit step and look at the turn angle per
  sample, never by eye: the crown peaks at 12.3° with fit 99.4%.
- **Motion: still bodies, living eyes, no gestures.** `vector-rig.js` drives
  the vectors. A figure stands still and the life is in its eyes: a look is
  chosen, reached with a 50–90 ms flick, held for a length of its own
  (~0.4–3.5 s, sometimes much longer), with a slow drift underneath and
  blinks on a separate irregular clock that sometimes doubles. Nothing here
  repeats a fixed loop, and **no figure follows the pointer** — Jonas ruled
  both out. Soft figures keep shape-preserving continuous motion (flame lean
  and breath, ghost hem ripple, ring precession); rigid ones never deform.
- **No turns, spins or other gestures.** A 360° turn drawn from real
  geometry (`vector-solids.js`) was built, skinned with the approved
  artwork, and then withdrawn on 2026-09-02 as overambitious. The file is
  parked in the workspace under `.withdrawn/` and is not shipped. Earlier a
  scale-X "turn" was rejected as 2D pretending to be 3D. Do not bring back
  any of it.
- **The hero crown is the vector crown** (`VectorCrown` in `src/Motion.jsx`):
  built from the baked trace, mounted on the shared rig with `gaze: "screen"`
  so the eyes look down at the product as before, cycling working → writing
  on the approved 23-second clock. The PNG hero
  artwork and `crown-hero-contour.svg` are no longer used by the hero.

## Remove the hero pause control — 2026-08-31

The user rejected the visible pause button on the official website and asked
for it to be removed. This supersedes the earlier instruction to ship a small
pause/resume control. Remove its markup, styles and manual toggle state; do
not relocate the control elsewhere. Preserve the approved animation timings,
offscreen/tab suspension and automatic `prefers-reduced-motion` behavior.
Keep the audio trailer's native playback controls unchanged. Deliver the fix
through the same authorized commit, push and official deployment workflow.

## Audio trailer and sidebar selection — 2026-08-31

The user requested two changes and explicitly authorized pushing and deploying
the website, including the previously approved source changes.

- Co-Founder uses the same selected blue `#0e84ff` and white labels as the
  department cards and agent rows. Its unselected hover remains warm gray;
  its green presence indicator is unchanged.
- The active trailer is the existing `/Users/jonas/Documents/QORPERA UX DEMO.mp4`
  export: 1920 × 1080, 59.63 seconds, H.264 with stereo AAC audio. The website
  uses the byte-identical `public/v24/qorpera-v24-audio.mp4` copy recorded in
  `assets-v24.manifest.json`. Its sampled opening, product and ending scenes
  match the approved V24 story. Do not regenerate or edit the source video.
- Show “60 sekunder · Med lyd”. Playback begins with audio after the visitor
  chooses the trailer; retain native controls, inline mobile playback, close
  behavior and focus restoration. Do not autoplay sound on page load.
- Keep the original silent master, Downloads copy, source snapshot and approved
  motion mockup immutable. The attached `PLATFORM-DEMO-DA.md` is a separate
  script, not the video asset or an instruction to change the website copy.

## Official production deployment — 2026-08-31

After approving the storage-plan revision, the user explicitly requested that
the existing website be deployed officially. This authorizes the production
build and deployment for this release and supersedes the local-only restrictions
below. The existing Vercel project is `qorpera-production/qorpera`, project ID
`prj_pzd6MqvqXCsIDa2j3mEjW860IrVU`; do not create a replacement hosting project.

- The initial V24 production deployment to `https://qorpera.com` and
  `https://www.qorpera.com` was `dpl_HQuYQ1xFpgpx4nf5qZ9nA6JjvdGU`.
  It was staged, checked, and promoted from an isolated prebuilt copy of the
  approved `landing/dist/client` files, and is the audio revision's rollback.
- Release inventory, rollback target and live verification are recorded in
  `.artifacts/v24-production/`. Keep QA files, credentials, source snapshots
  and review mockups outside the public deployment.
- The initial deployment used uncommitted source. The subsequent audio/sidebar
  request above now authorizes committing and pushing the approved changes.
- The audio revision's release and verification records belong in
  `.artifacts/v24-audio-release/`; they are local delivery evidence, not assets
  to publish with the website. Its optional Danish captions describe the
  music and UI sounds, without adding dialogue or editing the trailer.
- The original V24 inputs, approved mockup and separate logo checkout remain
  read-only. Publishing does not authorize changes to those sources.
- Cumulative distinct-skill count is now 10 of 10, including Sites hosting.
  Do not load an additional distinct skill for this task.

## Approved website adoption — 2026-08-31

The user has now approved the refined motion mockup and explicitly requested
that the website adopt it. The source is `.artifacts/v24-motion-prototype` at
the website root. This supersedes the earlier instructions to wait for mockup
selection, the avatar-row hero, and all conflicting historical directions below.

- Keep the approved split hero with a large, centered, left-facing Co-Founder
  crown, the restored 1254px material and original vector contour. No nodding,
  vertical movement or speech bubble. Eyes look down at the product UI with
  650 ms glances. Writing transitions are restored to 620 ms in both directions.
- Preserve the 23-second scene loop, reduced-motion support and offscreen/tab
  suspension. Do not ship the mockup's review toolbar, seek/reset controls,
  fixed-height scroll area, mockup title, or noindex metadata. The website uses
  normal document scrolling and a compact accessible pause control.
- The header uses only the supplied outlined Qorpera wordmark, without the
  icon. Footer and favicons retain the final blue/gold/charcoal brand assets.
- Keep the tighter friends composition: team left, heading higher and to its
  right; no outer card background or border. Stack title above team on mobile.
  Preserve the human photos, invitation treatment and small agent roster.
- Do not restore the separate Agenter i arbejde carousel. Remove the computer
  section's Region/København and Modeller/Alle details and extra trailer button.
  Preserve its animated computer interaction and Download link.
- Use Prøv gratis, not 14 dage gratis. The latest pricing revision below
  supersedes the earlier monthly amounts and hourly-rate presentation.
- Preserve product navigation, department ownership indicators, platform
  detection, release lookup/fallback, the approved trailer, existing legal
  routes and hosting configuration. Production delivery follows the explicit
  authorization above; do not commit without a user request.
- The approved mockup, original trailer/snapshot, live TikTok source and logo
  worktree are read-only. Rollback copies and validation live in
  `.artifacts/v24-site-adoption`; do not ship those review files in public assets.
- Cumulative skill count is 10 of 10. Reuse the established workflows.

## Storage plan revision — 2026-08-31

The user explicitly revised the actual website pricing after approving adoption.
Keep this change scoped to the website; the approved mockup stays immutable.

- Monthly amounts: Basis 185 kr, Standard 630 kr (up 50 kr), Dedikeret computer
  1.592 kr (up 100 kr). The price increases include additional storage.
- Remove all visible and accessible price/hour comparisons. Standard and
  Dedikeret computer have top-of-card badges for the existing approximately
  37% and 43% usage discounts, not subscription discounts. Basis has no badge.
- Basis has no generic “Inkluderer” heading. Its features are 100 GB storage,
  “En medarbejder-computer til hver agent over 74 timer”, connection from
  computer and mobile, and working in the cloud while the computer is off.
  The 74-hour phrase and “medarbejder-computer” are explicit user copy and
  supersede the older quota and terminology restrictions for this feature.
- Standard: “Alt i Basis, plus”, 250 GB storage, more than 3.5× additional
  computer usage, and priority access at peak times.
- Dedikeret computer: “Alt i Standard, plus”, 500 GB storage, a dedicated
  computer for the entire month, and early access to new features.
- Use readable feature headings instead of the old uppercase generic labels.
  Preserve the approved hero, animation timings, downloads and other sections.

## Prior V24 directions (historical where superseded above)

The user requested that the existing marketing site adopt the approved V24
product design. This supersedes the historical serif, wordmark-only, silhouette,
sky and kite art direction below. Keep the existing Danish marketing copy,
section anchors, download detection, and release fallback. Pricing follows the
explicit revision below.

- Use the V24 clean white/warm product UI, original soft colorful avatars,
  distinct Product/Business department heads, and visible ownership indicators.
- Human photographs are the approved generated demo identities, not testimonials.
- Use the separate logo task's approved final pack at
  `/Users/jonas/.codex/worktrees/5915/Qorpera_Base-step2/assets/brand/qorpera/final`:
  gold material crown on blue with charcoal eyes, selected tilt and lower-right
  crop. This supersedes the earlier crown-only identity and the logos pictured
  in the first three layout mockups. Preserve the supplied 4:1 lockups and use
  them at 192 CSS px. Do not recreate the mark or wordmark, remove the blue,
  change the eyes, add motion, or put the rocket into a brand lockup.
  Product agents and the immutable trailer retain their original V24 artwork.
- The approved V24 MP4 and snapshot are immutable. Public media are copies;
  avatar recolors use the snapshot's original appearance renderer.
- The live qorpera.com page was verified against this landing source on
  2026-08-31. Older hosting notes below describe an earlier deployment state.
- Keep legacy Next.js routes and all hosting configuration intact. This task
  is local only, with no commit or deployment.

## User revision — 2026-08-31

- The supplied pricing table replaces the earlier placeholders: Basis is
  185 kr/md for 74 hours (2,5 kr/t); Standard is 580 kr/md for 264 hours
  (2,2 kr/t); Dedikeret computer replaces Premium at 1.492 kr/md for 750 hours
  (1,99 kr/t). Monthly prices are authoritative; hourly rates are rounded.
  Existing trial, VAT, support and priority copy remains unchanged; the table
  does not independently verify those other commercial terms. The dedicated
  tier must not inherit the old placeholder claim of ten computers.
- Use “traileren” instead of “produktfilmen” in visible and accessible copy.
  The approved trailer itself and its path remain unchanged.
- Decorative rows of all avatars are not the desired visual direction. Use
  one or two original characters in composed scenes with scale, purposeful
  movement, and framing inspired by the supplied Grok Bot screenshots. Keep
  the Qorpera white ground and authentic V24 shapes, textures and colours.
- The user rejected the implemented research/development handoff, collaboration
  illustration and oversized outlined Ghost. Revert those three scenes to the
  preceding V24 layout, while retaining the pricing and “traileren” changes.
  The restored avatar rows are an interim baseline, not the desired new design.
- Create multiple distinct image mockups before any further visual changes to
  the website. Wait for the user to select or refine a mockup before building.
  Preserve the interactive roster, department heads, ownership indicators,
  human photographs and existing computer demonstration.
- Latest mockup feedback: the user sees promise in the first displayed concept
  with a different hero avatar. The third concept should become a section
  further down: a carousel presenting individual agents with example jobs.
  A combined image trials the native Co-Founder crown in the hero and the
  Customer Success heart in the carousel. The crown choice and combined layout
  remain proposals awaiting feedback; no visual implementation is approved yet.
  The reference and prompt are recorded in
  `.artifacts/v24-mockups/refinement-crown-carousel.json` at the website root.

# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

## Telaio Design Direction

The bar is a page that reads as *clean*. Restraint first: when something is not
carrying meaning, take it out rather than styling it.

**Pricing** sits below the company file: three real cards with a surface, a
hairline and a 560px floor, not a hairline grid — the grid version read as a
spreadsheet. Inside them the deadpan rules hold: mono labels, tabular numerals,
no badges, no "most popular", no struck-through anchor price. The columns are
equals; the middle one sits on paper against the others' tint and carries the
ink button, which says it is the common choice with weight rather than a label.
The CTA sits ABOVE the includes list, as the reference does. Three tiers, all priced — Basis / Standard /
Premium. Two things are deliberately NOT columns: an "efter aftale" plan (it
turns the last column into a phone call rather than a choice, and every CTA
here is a download) and the free trial. A 0 kr column invites people to pick
the cheapest thing and stop reading, when the trial applies to all three — it
is a hairline pill above the table instead, the one badge on the page, and it
states a fact about every plan rather than promoting one. Numbers in `PLANS`
are placeholders.

**The hero CTA is the one pill on the page**, and the one control that names
the visitor's machine (`Download til macOS`). Platform is detected after
mount, never during render — the Sites build prerenders this page, so a guess
baked into the HTML would be wrong for most visitors; until it resolves the
button reads `Download`, which is true everywhere. Every other button keeps
`--r-button`. The Apple and Windows marks are drawn in `PlatformIcon`, not
taken from the icon set: its `AppleLogo` is a stylised apple whose leaf floats
free of the body and reads as a blob at small sizes. The path in use is the
full-fidelity mark — a simplified one still rendered rough at 1x — at 20px.
Linux keeps the set's penguin, which is the correct mark there.

**The marketing voice is deadpan** (decided 2026-08-25, after the masthead
experiment failed): precision instead of persuasion. CTAs say only what they do
(`Download` — never a slogan on a button), true facts appear as mono key-value rows rather than icon lists, the catchphrase is a 12px mono
footnote, and nothing lifts, glows or pleads on hover. Marketing chrome uses two
radii: `--r-button` (5px) and `--r-card` (14px). The product mockups are the
warm zone and keep their own rounded voice — dry marketing around a warm
product is the contrast that makes both work.

Site copy is **Danish** (decided 2026-08-24): the product sells into Denmark and
the page speaks the buyer's language. Product and brand names (Dinero,
e-conomic, MitID, Qorpera) stay as they are; `lang="da"` is set in `index.html`.
Internal keys (worker `status`, CSS modifiers) stay English — `statusLabel`
carries the visitor-facing words. The visitor-facing word for the AI workers is
**agent** (decided 2026-08-25): agenter, AI-agenter — never medarbejder, which
read as HR software. People (Toby, Sofia) are mennesker, never agents.

- **White ground.** Not off-white, not paper, not sand.
- **The hero stands on a white floor, not a colour field.** Grid, ambient occlusion and a faint achromatic lift — nothing else. The blurred radial blobs went the same way the angular lime/cobalt/mint planes did before them: they were the loudest thing on the page. The floor is flat, never perspective; a floor with no horizon has nothing to converge on, and faking a vanishing point would be the one lie in the world.
- **The floor carries the motion, the cast does not.** Settle once on arrival, then a slow hum sourced from under the composer, with two pressure rings half a cycle apart. This is the only looping motion on the page and it earns the exception: a running machine makes the ground move, so the hum is a signal of the same kind the in-app state loops are, not decoration.
- **The opening is pinned** (2026-08-26, from the Grok Bot page): a 260vh scroll region with a sticky 100vh stage. Scrolling it plays the scene rather than moving past it — the hero blurs (depth of field, not a fade) and lifts away while the workspace card rises from its peek at the fold and grows to fill the frame. Progress is `--p` (0..1) from scroll position, written by one rAF-throttled listener: the reader is the clock, so it stops when they do. Both layers are absolutely placed in the stage; leaving them in flow made the stage taller than the viewport and clipped the card.
- **The sky** (2026-08-26): brain at ~1060px, reduced to a hairline contour by the two-mask XOR, tipped 28deg over the top-left corner and looking down into the page — the sun in the corner of a child's drawing. The cloud is a **whole closed contour, cropped only by the edge of the frame** — an earlier version clipped it to the head to hide the legs and left a hard cut hanging in mid-air. A shape must be cut by the window, never by a box inside it. Rotation is a **56deg lean** and the eyes tilt WITH it — counter-rotating them upright made the face read as pasted onto the shape. Every increase in lean pushes the lower eye down, so it has to be checked against BOTH edges it can hide behind: the header above and the shell card below (measured at 1440: header ends 86, eyes 127-440, card starts 477). The bottom fade also has to start low enough not to eat it. Check the rects, never by eye: turning it far enough to throw the legs out (214deg was tried) makes brain stop reading as brain. The legs are handled by placement plus a `linear-gradient` mask that dissolves the lower edge — applied to `.sky`, never to `.sky__body`, whose own two masks are busy making the contour. The eyes are counter-rotated so they stay upright, and they must clear the wordmark (check `.brand-mark` against `.sky__eye` rects, not by eye).
- The eyes must **never reach the edge of the shape** — not be trimmed by it. The wander runs in the rotated box frame where +x walks toward the edge the eyes already sit near, so travel is kept mostly on +y, into the body. A solid mask on `.sky__face` (89.29% of the face box, centred, since the box is inset -6%) stays as a backstop but should never fire. That mask must sit on a STILL element — the wander lives on an inner `.sky__gaze`, since a mask on the moving layer travels with the eyes and clips nothing.
- The sky's gaze has **intent, not drift**, and the eyes take **three genuinely different forms**: a narrow slit looking up (thinking hard), the plain tall oval at centre, and a big rounded SQUARE looking down (eager, curious — `sky-square` brings the corners in on a second animation running alongside the blink). Transitions are ~2% of the cycle: it snaps to an intention and holds it. 27s cycle, blink on 7.3s so the two never lock step.
- Separation closes as the gaze leaves centre, along the eyes' own axis. **Down is the exception**: the eye is 1.6x wider there, so the CENTRES close less — the edge gap still shrinks, which is what reads as closing, and any tighter overlaps the two squares.
- The down excursion **scales with viewport height** (`--dn`/`--dnl`/`--dnr`, tiers at 940px and 1060px). The shell card is the floor the eyes must not slide behind, and it sits lower in a taller window — pinned to the shortest case it wasted most of the travel.
- Three animation layers, because each needs a different reference frame: `.sky__gaze` carries the look direction, `.sky__pair` (one full-size layer per eye) carries the separation — expressed as a % of the FACE box, travelling along the eye axis, unit (+0.968, -0.252) — and `.sky__eye` carries the form scale. The eyes sit closer together than their geometric spacing at rest and close further at both extremes.
- Vertical room is the binding constraint and it is **asymmetric**: the eye pair spans ~313px between the viewport top and the shell card (~477px at 1440), leaving roughly 127px of travel up and only ~37px down. So the up-look is the big one and "searching" reads through the lateral darts, not through depth. The header is NOT a boundary — the eyes pass through empty header space between the wordmark and the nav — but the viewport top and the card both are. Re-measure the whole cycle after any change to size, lean or placement. This is the one sanctioned loop on the page: a sky that holds perfectly still is a ceiling. Everything else still fires once, and reduced motion stops all of it. It lives at the page root so it bleeds behind the header, sits at 13% ink, and drifts up and fades on `--p` so it never argues with the card. Contour, never silhouette: a solid shape that size is a wall, and this has to stay weather. Eyes are rings on the app's own geometry (face layer inset -6%, coordinates are percentages of that layer). `public/creatures/brain-hi.png` is 640px — enough for a 13% contour, and a quarter the weight of 1024.
- **The product shell is a window, not a slab.** It carries a hairline frame (`0 0 0 1px`), an inset top highlight for the bezel, and layered shadows — the app it depicts has a defined edge, so a shadow-only card reads as a screenshot bleeding into the floor.
- `.site` needs `position: relative` for the sky, and `.opening` uses `overflow: clip`, never `hidden` — `hidden` makes it a scroll container and silently breaks the sticky stage inside it.
- The pin is disabled below 900px and under reduced motion: a 260vh sticky region on a phone is a scroll trap, and the scene should simply be there.
- **The hero is text over the floor; the shell is the hero object.** Title (42px, `Start din virksomhed`), the catchphrase, and a single CTA — then the product shell rises directly below so its top edge (the ledge, cast standing on it) enters inside the first viewport. There is no chat composer in the hero: an input on a marketing page is a promise the page cannot keep, so chat is shown where it is real — the reply field inside the shell screenshot. Do not reintroduce a fake input.
- **The palette lives in the objects, not the ground.** Lime, mint, cobalt and coral appear in the cast, the kite and the product screen — never as a wash behind them. Every section is white paper; the near-black footer is the only hard dark anchor.
- Hairlines are `--line` at 11% and `--soft-line` at 7%. Heavier rules read as noise on white.
- The shell is the proof and it starts at the fold, not below it. The hero text never sits on top of application UI.
- **The workspace card is two columns, not three** (2026-08-26, adopted from the Grok Bot window): a rail of agents (creature avatar, name, right-aligned time, one-line snippet) and a single thread. The context/computer column is gone — a third column made the card read as a dashboard, and the claim here is a colleague. The thread is bottom-aligned, the way a real thread sits scrolled to its newest message; it must never leave a void above the composer.
- The thread's grammar: a checklist receipt (Virk / e-conomic / MitID / Rapport) in the same key-value voice as the marketing spec rows, centred grey dividers for system events ("Beskeder fra", "Oprettede rutine"), grey bubbles for agents with coloured inline mentions, one dark right-aligned bubble for the founder, and a handoff chip. Traffic lights and a 16px radius; the wrapper radius matches the card.

## Type

Three faces, three jobs. Do not add a fourth, and do not use one in another's role.

- **Display -- Instrument Serif.** Every headline, the wordmark, card titles. Regular weight only; it is a display serif and does not need bold. Tracking around -0.025em, leading under 1.
- **Text -- Geist.** Body, navigation, buttons, product UI.
- **Mono -- Geist Mono.** Only for things that are genuinely data: eyebrows, step and pack numbers, machine stats, status badges. Eyebrows are uppercase, tracked 0.14em, with a lime tick that repeats the crossbar in the mark.

The serif is the whole point: a high-contrast serif against a technical sans makes the company read as an institution and the interface around it read as a machine. Swapping one grotesque for another does not change how a page feels -- that was tried and it looked identical.

The ground is white. Not off-white, not paper, not sand.

## Logo

- **There is no symbol. The mark is the word**, set in the display serif at the
  same weight as the page's headlines, so the brand reads as the same hand that
  wrote everything else.
- A loom glyph stood here for one round (`Delaio` is a coined take on the
  Italian *telaio*, the loom): a closed frame with weft threads across the
  opening. It kept reading as a UI icon -- a list view, a text block -- rather
  than as a mark. Lightening it, standing it upright and sitting it on the
  baseline fixed the craft without fixing the read, so it came out. It is in the
  git history; do not restore a symbol without solving that problem first.
- **The header has no load motion.** The Company41 mark morphed
  `Company41 -> CompanyAI`; the loom wove its threads in once. A wordmark with
  nothing to reveal should not be given something to do.
- The app tile inside the product mockup is the wordmark's initial in the same
  display serif, white on cobalt.
- The favicon is Folio, the product mascot, composited by
  `scripts/make-favicon.mjs`. It was never the wordmark glyph, so it is
  unaffected by any of this.

## Header

- A flat, full-width bar that belongs to the opening scene and scrolls away with it. It does not stick, shrink, float, or blur.
- Header components are 25% larger than the original pass: an 85px desktop bar, a wordmark up to 281px wide, 17.5px semibold navigation, and a 43px CTA. Keep the full desktop navigation through 881px; collapse it to the mobile menu only at 880px and below.
- The shared desktop content frame tops out at 1280px for the header and primary section interiors.

## Friends card

- The "Byg / med venner" headline has a forced line break after "Byg" and uses the exact display font, size, tracking and leading of `Company computers`. On desktop, the full composition shifts 36px right while the headline is pulled 320px left and 120px up into the open upper-middle area; `med venner` must remain one line. Mobile returns to headline-first reading order without either offset. The pair remains within a 1200px frame with a 56px maximum grid gap. The team content is freestanding with no outer border, background, radius, shadow or container padding, while its internal divider remains. Its internal system—title, people rows, avatars, invite control, labels, spacing and agent characters—is 25% larger than the original pass. People and invite rows are name-only with no role, status or join-URL sublines; the visible friends are Toby and Sofia. The "Agenter i arbejde" label is a true eyebrow (11px mono, tracked 0.15em), and this section shows the first five agent characters at 100px, omitting the final teal character so the lineup remains one row.

## Company computers

- This section borrows the anatomy of the Qorpera Desktop hero: a large two-line serif product name and compact CTA on the left, one carefully drawn computer on the right, and the existing colorful agents playing around its frame. Do not return to a grid of separate monitor cards.
- Keep the left side sparse so the title group—not a tall column of body copy—centres visually against the monitor. The only supporting line is `Hver agent får sin egen.`; below the CTA sit two spec rows (Region — København, Modeller — Alle) in the data voice — never an icon list.
- The monitor screen shows a restrained Qorpera workspace with real names, tasks, progress and EU-machine context. The screen is product proof, not generic dashboard decoration; keep the surrounding page white. Friends, company computers and company file sit on plain paper — the lime/mint/cobalt washes that used to bridge them were removed on 2026-08-26. With the cast, the kite and the shell all carrying colour, the ground has no business adding more.
- The company-file section opens directly with `Your entire company in one place.`; do not restore the redundant `The company file` eyebrow above it.

## Staff characters

- The site reuses the desktop app's eight staff silhouettes so a visitor recognises the same characters once they open the app. Keep the two in sync.
- Art is normalised by `scripts/prepare-creatures.mjs`: every silhouette is rescaled about the canvas centre to one common fill so a single `size` prop reads at the same visual weight, and the app's eye geometry is rewritten with the same transform into `src/creature-data.js`. Never hand-edit that file.
- Tinting is a CSS mask over `--creature-color`, not an image filter, so one asset serves every brand colour. Light bodies (lime, mint, paper, white, amber) get ink eyes.
- Lantern is retired. It is gone from `scripts/prepare-creatures.mjs`, so it is absent from the generated data and never shipped. Seven characters remain.
- Each character keeps one canonical colour everywhere, from the app's profile palette: brain violet, pebble emerald, folio cobalt, wisp coral, ribbon pink, halo orange, bloom teal. The cast should read as a set, not a swatch. Override only where a section background kills the contrast -- brain goes paper on cobalt, and mint sections avoid emerald and teal.
- **The ledge carries one scene: folio flying a kite.** Four vignettes were tried and read as a sticker sheet; one figure at play reads as a story. The kite is the page's one richly coloured object — paper panels in the cast's palette (coral, mint, cobalt, lime) split by white spars, a sagging flying line, a long S-tail with four bows — drawn as inline SVG because the curves are the beauty. The scene sits on the hero's RIGHT flank (mirrored via scaleX(-1) on the SVG and the flyer, so the raised nub stays on the string's side). The line lands on that nub — he holds it — and the tail sweeps outboard, never crossing the line. Happy on a face with no mouth is the SQUINT, not the stare: eyes scaled shut into ^_^ (scaleY 0.3, blink disabled for this one figure). Wide `stare` eyes plus a backward lean read as fright — that combination is banned as a joy pose. Everything is still. The scene hides below 1024px, where the kite would graze the title.
- The iron rule that got here: **these are standing figures with fixed limbs — never give them sitting or gripping poses** (swings, slides, jump ropes all failed as pasted deformation). Standing verbs only, and transforms place a body, they do not pose it. Contact shadows via `onLedge` wherever feet meet a surface.
- A character resting on a surface uses `state="standing"`, which breathes from its feet instead of bobbing. The `idle` bob translates upward and would lift it off the edge.
- `gazeX`/`gazeY` slide both pupils toward whatever the character is watching; `stare` widens them and stretches the blink cycle so the look holds.
- Do not try to outline a character with `filter: drop-shadow`. The mask clips the shadow away, so it renders nothing.
- Motion states mirror the app's: `idle`, `working`, `writing`, `attention`. Body and face carry the same animation and delay so the eyes stay registered. All of it stops under `prefers-reduced-motion`.
- Characters are decorative: always `aria-hidden`, never the only carrier of meaning.

- **The close** is the last section and the only one allowed to encourage. Furniture stays deadpan — white paper, serif headline, the same OS pill as the hero — but the copy asks for the sale, and the three mono facts underneath (`14 dage gratis · Ingen binding · Maskiner i Danmark`) answer objections rather than shouting past them. The pricing head above it is centred, because the table it introduces is three equal columns.
- **One download button**, `DownloadButton`, used by the hero and the close. It names the visitor's own OS, detected after mount — never during render, since the Sites build prerenders the page and a guess baked into the HTML is wrong for most readers. Until it resolves the label is plain `Download`, which is true everywhere.

## Hosting

- The Sites handoff (`worker/index.js`, `.openai/hosting.json`,
  `scripts/prepare-sites-build.mjs`, `tests/sites-worker.test.mjs`) stays
  intact — `npm run build` still produces `dist/client`, `dist/server` and
  `dist/.openai/hosting.json`.
- `vercel.json` builds with plain `vite build` and serves `dist/client` as an
  SPA. It deliberately skips `prepare-sites-build.mjs`: Vercel has no use for
  the worker bundle, and running it would only slow the deploy.
- Staging lives in its own repo and Vercel project. **qorpera.com still
  serves the old Next.js site** (`Qorpera/Qorpera_Website`, 21 routes
  including `/terms` and `/privacy`). Do not point the domain here until
  those pages have somewhere to live and the placeholder prices in `PLANS`
  are real.

## Brand strings

- Every user-visible name, wordmark, tagline, promise and domain comes from
  `src/brand.js`. Do not hardcode the company name in JSX. `index.html` uses
  `%BRAND_NAME%`/`%BRAND_TAGLINE%` placeholders filled by the `brandHtml`
  plugin in `vite.config.mjs` from that same module -- do not hand-edit its
  title or `og:` tags.
- The mark is the exception and cannot be renamed this way: `src/Brand.jsx`
  and `src/AnimatedBrand.jsx` encode `41` as geometry for the 41-to-AI morph.
  A Danish name makes the rename a logo rebuild. See `RENAME.md`.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## The computer screen is driven, not photographed

The compute section shows a **desktop**: a wallpaper surface with the app
window inset on it, so the wallpaper reads as padding. Inside the window
everything is a **skeleton** -- bars, not words -- and a looping agent cursor
(`.drive`) drives it. Rules:

- **No words in the mock, and no wordmark.** A mock that spells out real
  headings invites the reader to read the mock instead of the page, and every
  string in it is a claim someone has to keep true. The app tile is unlettered
  too: a wordmark shrunk into a 19px square is the one piece of brand on the
  page rendered too small to read as brand.
- **The driver is a figure, not a name.** The creature identifies who has the
  cursor. No chip or ring around it: a ring there fights the click ring for the
  same few pixels and reads as a second, permanently-open button. The violet
  belongs to the pointer instead -- a bloom under the arrow and a violet edge
  on it -- as highlight rather than container.
- **Clicks must land on controls, and controls must answer.** Five per loop:
  the rail moves its active mark, the ghost button opens a panel (and closes
  it before the hand leaves -- a menu left hanging reads as a stuck state), the
  card takes selection and grows, its button puts a new item at the top of the
  list, and a row opens to show what is under it.
- **New items land at the top.** The tail of the list is exactly where the
  window clips, so an item appended there is added where nobody can see it
  happen.
- **Stops are measured in the state the cursor will find, not the resting
  one.** The card opens on the third click and pushes its own button and the
  whole list down; the fourth click adds a row above the fifth click's target.
  Measuring everything once, at rest, put the last two clicks 13-18px above the
  controls they were meant to hit. Expandables are opened, measured, and shut
  again during the build.
- **Things may open; nothing may complete.** Panels, cards and rows expand --
  that is what makes the screen read as used, and abstract bars appearing
  claim nothing. What is still forbidden is finishing work: no bar advances, no
  state flips, no counter ticks. Animating work completing claims work the
  product has not done.
- **One miniature, not a reflow.** Every interior length is a multiple of
  `--u` (1px at the 554px design width, shrinking with the display), so a
  390px phone shows the same picture as a 1440px desktop. `transform: scale()`
  cannot do this -- CSS will not divide a length by a length, so the unitless
  ratio it needs cannot be derived from the container. Hairlines and shadows
  stay unscaled so they never fall under a physical pixel. **Do not
  reintroduce fixed px inside the window**: that is what burst the frame at
  narrow widths in the text version.
- **Cursor coordinates are measured, never written.** Built from live rects on
  mount and on resize. The cursor is not part of the scaled subtree, so the
  rects it reads are already in display coordinates.
- **Point at the middle, and dwell.** The tip sits on the centre of whatever
  it touches. The figure trails below-right and crosses a bar or two doing it,
  which is what a real pointer does -- the older rule that kept it in
  whitespace was written when the mock still had words underneath, and it left
  the cursor hovering off-centre of everything. A pointer that never rests
  reads as a screensaver.
- **Travel eases; results do not.** Anything a click causes uses `DRIVE_SNAP`
  and is essentially complete within 0.2s. A result that unfolds over a second
  reads as a transition being performed at you rather than as something that
  happened. Only the hand's own movement between controls is eased.
- **No colour off the pointer.** Violet lives on the arrow's edge and the click
  ring. A bloom behind the cursor puts a coloured haze on the very screen it is
  supposed to be pointing at.
- **The loop starts when the section is looked at, and starts at the
  beginning.** Left running from page load it is most of the way through by the
  time anyone scrolls down -- they arrive at a half-open card and a cursor
  already leaving. Resuming from where it paused has the same fault, so
  re-entering rewinds to zero. The trigger is a trimmed root band
  (`rootMargin: "-12% 0px -25% 0px"`), not a ratio: an element taller than the
  shrunken root can never reach a threshold like 0.4, and this mock's height
  varies with the viewport.
- Not built under `prefers-reduced-motion`, or below 300px of window; `.drive`
  is `opacity: 0` at rest so it never parks in a corner.

Reference for the idea: the Grok Bot page's looping cursor-bot video. Ours is
DOM and Web Animations rather than an mp4, so it stays sharp and costs no
bytes.

## What the plans actually differ on

Four axes, in this order: **computer-hours** (the metered resource), priority
during peak hours, how support answers, and early access to new features.

Agent count is deliberately absent. Agents are not metered -- the machines
they run on are -- so a plan that counts agents describes a product we do not
sell. The same rule killed the old lists, which invented MitID/CVR/e-conomic
integrations, own-region hosting, audit trails and invoicing as tier
differentiators.

**The hour counts are placeholders, like the prices.** Both are shaped to be
plausible, not sourced, and both must be replaced with real figures before
this page answers on qorpera.com.
