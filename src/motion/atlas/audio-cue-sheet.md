# Atlas Showcase Audio Cue Sheet

This demo should use real licensed or recorded audio clips. The mix script only
places, trims, fades, and limits those clips against the Remotion timeline.

## Direction

- Keep the first 12 seconds restrained, tactile, and high precision.
- Avoid synthetic whooshes, game-like sparkles, carnival melodies, and obvious
  stock trailer risers.
- Typing should be a real keyboard recording cut into the three typed sentence
  windows, not individually synthesized taps.
- Status sounds should feel like polished product feedback: small, confident,
  and rhythmically tied to the visual status changes.
- The results section can carry a subtle optimistic music bed, but it must stay
  below the UI sounds and never become the main character.

## First 15 Seconds

| Time | Frame | Cue | Audio intent |
| ---: | ---: | --- | --- |
| 0.00 | 0 | Start | Quiet premium bed, almost felt more than heard. |
| 0.60 | 18 | Cursor enters | Soft pointer movement accent, no big sweep. |
| 1.33 | 40 | Cursor reaches Atlas button | Tiny hover/weight cue. |
| 1.67 | 50 | Button click | Rounded tactile click, close and dry. |
| 1.70 | 51 | Button expands into chat | Short soft swell, fast attack, clean tail. |
| 2.93 | 88 | Placeholder wave | Single delicate text shimmer. |
| 3.73 | 112 | Typing sentence 1 starts | Real fast keyboard recording. |
| 4.47 | 134 | Sentence 1 period | Natural keyboard stop, tiny punctuation accent if needed. |
| 4.87 | 146 | Typing sentence 2 starts | Same keyboard speed and texture. |
| 5.63 | 169 | Sentence 2 period | Natural pause, no swell. |
| 6.03 | 181 | Typing sentence 3 starts | Same keyboard speed and texture. |
| 6.83 | 205 | Typing complete | Let the text sit; no transition yet. |
| 7.93 | 238 | Send click | Better click than previous pass, no whoosh. |
| 7.97 | 239 | Chat collapses to status | Compact morph accent, not a sweep. |
| 8.27 | 248 | Reading status | Status pulse 1. |
| 9.17 | 275 | Mapping status | Status pulse 2 with slightly brighter detail. |
| 10.07 | 302 | Writing status | Status pulse 3, light repeating texture. |
| 10.97 | 329 | Briefing status | Status pulse 4, preparing resolution. |
| 12.00 | 360 | Complete square | Small resolved pop. |
| 13.80 | 414 | Workspace reveal | Results bed begins, richer but still clean. |

## Asset Folders

Put audio files under `public/demos/audio-assets/atlas/` using the filenames
listed in `audio-cues.json`. Then run:

```bash
npm run motion:audio
```

The generated mix will be written to `public/demos/atlas-showcase-audio.wav`.
