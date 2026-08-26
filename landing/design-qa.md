# Company41 Landing Page — Design QA

Date: 2026-08-17

## Evidence

- Current CTA source truth: `C:\Users\jonas\AppData\Local\Temp\codex-clipboard-53fbebbc-5ad6-41e3-8141-1d5c49f92de0.png`, showing the prior plain-text treatment, plus the requested contained vibrant-color correction.
- Current browser-rendered implementation: `qa/header-cta-vibrant.png` at 1280 × 720 CSS pixels, device pixel ratio 1.
- Focused normalized comparison: `qa/header-cta-comparison.png`; both CTA regions are 263 × 126 pixels at 1× density.
- Current source: `C:\Users\jonas\AppData\Local\Temp\codex-clipboard-3aaf7309-fdb3-441c-a9e1-287b14fb82a7.png`
- Same-input hero-height comparison: `qa/hero-height-comparison.png`
- Browser captures: `qa/prototype-hero-tall-viewport.png`, `qa/mobile-hero-revised.png`, `qa/company-packs.png`, `qa/process.png`, `qa/early-access.png`
- Viewports checked: 1377 × 1313 reported tall desktop state, reference-proportion crop, default desktop, and 390 × 844 mobile.

## Current CTA Comparison

- State: desktop default and hover states at the top of `#top`.
- Full-view evidence: `qa/header-cta-vibrant.png` confirms the button remains aligned inside the header and does not disturb the logo, navigation, border, hero title, or composer.
- Focused evidence: `qa/header-cta-comparison.png` shows the previous plain text beside the new 46 px-high cobalt container with white type, dark outline, 12 px radius, and compact pressable shadow.
- Hover evidence: the cobalt surface changes from `#2d6ff2` to `#174fc8`, lifts by 1 px, and increases its shadow from 3 px to 4 px.
- Functional evidence: the CTA retains the current Windows installer URL and `download` attribute.
- Browser console: no application errors were present.

## CTA Comparison History

1. Earlier finding: the top-right conversion action appeared as ordinary navigation text and did not have its own vibrant surface.
2. Fix: separated the CTA from navigation underline styles and added a cobalt container, white text, dark outline, pressable shadow, hover state, and a matching mobile-menu treatment.
3. Post-fix evidence: the normalized focused comparison shows a clearly contained conversion control with no P0, P1, or P2 visual mismatch.

## Fidelity Review

| Surface | Result | Evidence |
| --- | --- | --- |
| Hero layout | Pass | The desktop hero now follows the reference's roughly 1.4:1 width-to-height proportion instead of expanding to fill tall browser windows. The product proof appears immediately after the compact color field. |
| Typography | Pass | Manrope Variable reproduces the friendly, mainstream grotesk character with comparable scale, weight, tracking, and wrapping. |
| Composer | Pass | The textarea, outlined attachment control, Build selector, microphone, and circular send control match the reference anatomy and density. |
| Header conversion CTA | Pass | `Build your company` is now a distinct cobalt button with a clear boundary, readable contrast, and contained hover/active feedback. |
| Color and surfaces | Pass | Warm paper, acid lime, cobalt blue, mint, black ink, fine borders, and restrained elevation are consistently tokenized. |
| Product proof | Pass | The application shell begins below the fold and preserves the intended staff rail, work conversation, and contextual computer/memory panel. |
| Responsive layout | Pass | No overlap, clipping, unusable controls, or broken hierarchy appeared at desktop or 390 px mobile width. |
| Icons | Pass | Phosphor icons are consistently sized and aligned; no emoji, inline SVG, or text-symbol substitutes are used. |
| Copy | Pass | Sections form a coherent landing-page narrative from idea, to working company, to packs, infrastructure, and early access. |

## Interaction Review

- Hero prompt accepts text and propagates it into the product workspace.
- Build mode menu opens and closes correctly.
- Microphone control exposes a visible active state.
- Build submission shows a loading state and scrolls to the product proof.
- Worker selection updates the active task, status, progress, computer, and memory context.
- Computer and Memory tabs switch correctly.
- Desktop and mobile navigation links reach the correct sections.
- Company pack actions populate the hero prompt.
- The desktop and mobile `Build your company` actions resolve to the current Windows installer.

## Accessibility Review

- Semantic headings, navigation landmarks, form labels, buttons, and dialog roles are present.
- Interactive icon controls have accessible names and tooltips.
- Keyboard focus indicators are visible.
- Controls retain practical mobile tap targets.
- Reduced-motion preferences disable smooth transitions and animation.
- Text and status colors maintain readable contrast on their intended surfaces.

## Runtime Review

- Vite development server starts successfully at the local preview URL.
- Browser console contains no errors or warnings from the application.
- The verified installer URL returns GitHub's attachment redirect for `Qorpera-Base-Setup-0.19.0.exe`.
- `npm ls --depth=0` reports the expected pinned dependencies without errors.
- The repository-level `npm run check` could not start because the root workspace dependencies are not installed (`biome` is unavailable). This is an environment prerequisite and not a prototype defect.

## Findings

No P0, P1, or P2 findings remain.

final result: passed
