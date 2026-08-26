# The White Floor

The set every Company41 campaign is shot on, built as code. Frames are composed
from a fixed kit of world primitives and rendered to real PNGs at real channel
sizes, so an ad and the live site cannot drift apart — they read the same glyph
geometry, the same cast art and the same tokens.

```bash
node world/measure-cast.mjs   # regenerate creature-bounds.mjs (only after new art)
node world/render.mjs         # render every frame to world/out/
node world/render.mjs portrait  # render only frames matching a string
```

`world/out/index.html` is a contact sheet of everything that was rendered.

## Files

| File | What it is |
| --- | --- |
| `world.css` | The set: floor, light rig, terrain, cast, type. Nothing else may appear in a frame. |
| `world.mjs` | The primitives as functions — `light`, `composer`, `shell`, `machines`, `staff`, `wordmark`, `avatars`, `signoff`. |
| `frames.mjs` | The campaign catalogue. Every frame Company41 ships, as data. |
| `render.mjs` | Renders the catalogue to PNGs and builds the contact sheet. |
| `measure-cast.mjs` | Measures the alpha bounds of each silhouette. |
| `creature-bounds.mjs` | Generated. Do not edit by hand. |

## Scale

A frame declares `--w` / `--h` in pixels. Everything else sizes off `--u`, which
is **1% of the frame's short edge**. That is what keeps a character, a hairline
and a headline at the same physical weight in a 1920×1080 billboard and a
1080×1920 story. Never size anything in raw pixels inside a frame.

## Adding a frame

Add an entry to `frames.mjs` with an `id`, a `format`, the `sizes` it renders at
and an `html()` that returns markup built only from `world.mjs` exports. If you
need an object that is not exported there, you are either adding a new world
primitive — a deliberate decision, made in `world.mjs` and `world.css` — or you
are leaving the universe.

Adding a new *format* is a bigger decision. There are six, and the seventh gets
argued in the universe document before it gets written here.

## Three things that will bite you

**CSS `mask-image` is CORS-restricted.** Unlike `background-image`, a mask will
not load cross-origin, and every `file://` URL is its own opaque origin. Open a
frame straight off disk and every character renders as an empty box while the
screenshot succeeds happily. `render.mjs` serves the prototype over local HTTP
for exactly this reason, and treats any failed asset as a fatal error.

**A double-quoted `url()` inside a `style` attribute closes the attribute.**
`style="--art:url("../x.png")"` truncates at the second quote and silently drops
that declaration and every one after it. Custom properties carrying URLs use
single quotes.

**Characters do not fill their own canvas.** `prepare-creatures.mjs` normalises
the art to a common fill, which leaves transparent padding on every side. A
character placed with `bottom: 100%` floats above the surface by that padding —
`staff({ onledge: true })` subtracts it using `creature-bounds.mjs`, then sinks
the feet 0.4u into the edge so the contact reads as weight.

## Known placeholders

The two founder avatars in format 05 are abstract gradients, not people. They
are the only humans the universe permits and they need real photography before
any paid run — a stock face is a fake customer. Everything else in `world/out/`
is production-ready.
