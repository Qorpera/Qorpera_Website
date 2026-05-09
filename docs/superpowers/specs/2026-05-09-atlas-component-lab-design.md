# Atlas Component Lab Design

## Goal

Add a dev-only component lab inside the existing Atlas demo workspace so individual demo components can be tuned in isolation while staying wired to the real Remotion demo.

The lab is not a detached prototype. Any saved change updates source-controlled configuration files that are imported by both the isolated preview and the full `AtlasShowcaseFrame`, so the live demo reflects the same settings after Next hot reloads.

## Reference Pattern

The reference page at `https://thariqs.github.io/html-effectiveness/07-prototype-animation.html` works because it keeps a small micro-interaction focused:

- a single preview surface
- a compact set of timing/easing controls
- visible keyframes
- copyable output that describes the implementation

Atlas should adopt the same working pattern, but with the output wired into the real demo instead of producing standalone CSS.

## First Version Scope

The first version covers two component families:

1. `Logo mark`
   - Preview static, wave, planning, moving, and celebrate states.
   - Tune size, tile size, spread, eye scale, and selected motion frame.
   - Show the same mark implementation used by the opening scene and status checks.

2. `Status check`
   - Preview Reading, Mapping, and Writing states.
   - Tune text size, weight, letter spacing, line height, logo tile size, logo offset, and timing windows.
   - Preserve the current full-demo behavior unless edited through the lab.

Buttons, tabs, workspace chrome, cards, cursors, charts, and document visuals are explicitly later additions. The v1 architecture should make them easy to add, but it should not build all of them up front.

## Route and Layout

Keep the existing route:

`/demos/atlas-showcase`

Add a top-level mode switch:

- `Timeline`: the current full-demo player, scrubber, beat buttons, and reference library.
- `Components`: the new component lab.

The component lab layout:

- left rail: component list grouped by category
- center: isolated preview canvas, with frame scrubber for the selected component
- right rail: structured controls
- lower strip: keyframe/timing rows and current source summary
- optional full-demo preview: compact full `AtlasShowcaseFrame` at the same frame, so edits can be checked in context

The UI should stay dense and work-focused. This is an internal motion tooling surface, not a marketing page.

## Data Flow

Introduce typed config modules under `src/motion/atlas/config/` or a similarly focused directory:

- `logo-mark.config.ts`
- `status-check.config.ts`

The real demo imports those configs instead of hard-coded values for the covered properties.

The component lab imports the same configs for initial render and sends writes to a dev-only API route:

`POST /api/demos/atlas-showcase/config`

The API route accepts a narrow payload:

- config target id
- field path
- typed value

It validates the target and field against a whitelist, rewrites only the relevant config file, and returns the updated config. It does not accept arbitrary file paths, source text, or generated code.

## Editing Model

Controls should map to structured config fields, not direct source edits. Examples:

- sliders for numeric values such as `textSize`, `letterSpacing`, `tileSize`
- segmented controls for motion states
- numeric inputs for frame windows
- color inputs only where the demo already exposes color as a stable design token

Every control change may preview immediately in React state, but source writes should be deliberate enough to avoid excessive file churn. The recommended v1 behavior is:

- live preview on input change
- write to file on blur, Enter, or a small debounce
- show save status: idle, writing, saved, error

After the file write, Next HMR refreshes the actual demo because the real demo imports the changed config.

## Component Boundaries

Extract covered visuals into reusable exported components or pure helpers where needed:

- `AtlasMark` and mark motion helpers should become importable by the lab.
- Status-check preview should reuse the same renderer as the full demo where possible.
- Config types should be exported and used by both the demo and API validation.

Avoid a broad refactor of `AtlasShowcase.tsx` in v1. Move only the code required to make Logo mark and Status check editable.

## Safety

The write API must be development-only:

- reject when `process.env.NODE_ENV === "production"`
- write only known config files
- validate numeric min/max ranges
- preserve TypeScript syntax by writing config as formatted, deterministic source

No user-provided JavaScript, JSX, CSS text, or arbitrary file path should be executed or written.

## Testing

Add focused tests for:

- config modules expose the values consumed by the demo
- API route rejects production mode
- API route rejects unknown target/field paths
- API route rewrites an allowed field without touching unrelated config content
- the existing Atlas style regression tests continue to pass

Manual verification:

- open `/demos/atlas-showcase`
- switch to `Components`
- edit Logo mark tile size
- confirm isolated preview changes
- confirm full demo preview changes after save/HMR
- edit Status check text sizing
- confirm full status-check moment reflects the update

## Non-Goals

- no arbitrary AST/source editor
- no standalone animation export system
- no persistent database
- no production editing surface
- no editing every Atlas component in v1

## Open Implementation Notes

The current `AtlasShowcase.tsx` is large. The implementation should start by extracting the smallest safe units around `AtlasMark` and `WorkingStatusContent`, then wire configs through those units. A future pass can split more workspace scenes into separate files, but that is not required for v1.
