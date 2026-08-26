# The White Floor — the world, in 3D

A real-time WebGL build of the Company41 universe, and the pipeline that turns
it into shortform video. The world is one scene split into two territories:

```
  z < 0   THE FLOOR   white, no horizon, lit from underneath. Interface is the
                      only architecture. The seven staff live here at 1 unit tall.
  z = 0   THE GLASS   the border. A window from the floor, a screen from the desk.
  z > 0   THE ROOM    warm, material, human-scaled. A desk, a lamp, a person.
```

A camera dolly along +z travels from one world into the other without a cut.
That is the whole point of building it this way rather than as two sets.

```bash
node world3d/render.mjs still establish 4                 # one frame to look at
node world3d/render.mjs clip through-the-glass            # a 1080x1920 mp4
node world3d/render.mjs clip establish --size 1920x1080 --fps 30
node world3d/build-artifact.mjs out/world.html            # one shareable file
node world3d/measure-cast.mjs                             # after new cast art
```

Open `world3d/index.html` through any static server to explore it live.

## Files

| File | What it is |
| --- | --- |
| `src/cast3d.mjs` | Traces each staff silhouette out of its alpha channel and extrudes it. |
| `src/world.mjs` | The set: floor, light rig, interface architecture, the glass, the room, the human. |
| `src/app.mjs` | The stage, the idle life, and the shot list. |
| `src/main.mjs` | Viewer entry. `src/main-artifact.mjs` is the standalone entry. |
| `render.mjs` | Headless frames → ffmpeg. |
| `build-artifact.mjs` | Bundles everything into one self-contained page. |

## The cast is not modelled

Each character is traced from the same PNG the site and the app already ship,
simplified, smoothed, and extruded with a soft bevel. Eye geometry comes from
`../src/creature-data.js` unchanged. Change the art and the 3D cast changes with
it — there is no second copy to keep in sync.

## Shots

A shot is a camera track plus a duration, held as data. Any time can be seeked
directly, so the renderer never has to play a clip to reach a frame, and a
render is deterministic — the same shot always produces the same file.

Tracks are framed against **16:9**. `applyShot` holds the *horizontal* field
constant on narrower aspects, so one set of keyframes reads the same in a
billboard and in a story instead of cropping in hard on vertical.

## Five things that will bite you

**Additive blending does nothing on white.** The floor's colour pools are
composited with ordinary alpha, not added. Adding to paper white clamps and the
ground stays blank.

**Filmic tone mapping greys the paper.** ACES rolls 1.0 off to about 0.8, which
turns the one asset this brand protects hardest into a light grey. Tone mapping
is off and the lights are dialled to sit under clipping instead.

**The border needs a wall, not a frame.** The bezel is a shape with a hole in
it, and a large white masking plane fills the rest of the plane. Without the
mask the room and the person in it are plainly visible above and beside the
frame, and the two territories stop being separate places.

**The viewer's animation loop will fight the renderer.** It re-seeks and
re-renders between the renderer's seek and its screenshot, so every captured
frame is whatever the viewer happened to be playing — which looks like a
plausible render and is silently the wrong shot. `window.__c41Manual` stops it.
The on-canvas controls are hidden during a render for the same reason: an
element screenshot captures whatever overlaps the box.

**Breathing must ride on the holder, not the inner group.** The inner group
carries the scale that normalises a traced mesh to 1 unit tall; overwrite it and
the character renders at pixel size.

## Known gaps

- The human is a stylised figure in warm clay — deliberately not a particular
  complexion, and deliberately low-detail. It has eyes and nothing else, which
  is the cast's own grammar. It does not yet animate beyond the idle scene.
- Characters do not walk. They stand, breathe, blink and look; movement between
  marks is the next thing to build.
- The composer's typed face points at the glass, which is correct — the person
  types it — but it means most floor-side cameras see its back.
