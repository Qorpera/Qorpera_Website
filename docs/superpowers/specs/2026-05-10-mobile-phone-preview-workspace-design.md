# Mobile Phone Preview Workspace Design

Companion visual artifact: [2026-05-10-mobile-phone-preview-workspace-design.html](./2026-05-10-mobile-phone-preview-workspace-design.html)

## Objective

Create an internal workspace where Qorpera can be inspected through realistic phone-sized frames while the actual site runs in an iframe. The workspace should make mobile layout problems visible quickly and give us a stable place to verify responsive fixes across the main marketing pages.

## Current Context

The site is a Next.js marketing app with a shared `MarketingShell`, page-level client components, and large product visuals for Atlas and Work. The current small-screen shell hides the primary navigation and keeps only the "Try Qorpera" menu, so phone users lose access to most routes. Some hero/product sections use large fixed visual compositions that need mobile-specific behavior to avoid cramped or clipped layouts.

## Scope

- Add a local/internal phone preview workspace route, proposed as `/phone-preview`.
- Render the selected route inside a phone frame using an iframe.
- Provide controls for route, device preset, orientation, reload, and opening the selected route directly.
- Include starter routes: `/`, `/atlas`, `/work`, `/ai-check`, `/data-hosting`, `/use-cases`, `/documents`, `/signup`, `/contact`, and `/about`.
- Add a first pass of mobile compatibility fixes for shared navigation and the highest-risk marketing/product pages.
- Verify that key pages do not have obvious horizontal overflow, hidden navigation, or unusable primary calls to action at phone widths.

## Non-Goals

- Do not make the preview workspace customer-facing navigation.
- Do not replace real device/browser testing; this workspace is a fast inspection surface.
- Do not redesign the desktop site.
- Do not add authentication or persistent project state for the preview workspace in this pass.

## Preview Workspace UX

The workspace should open directly to a split inspection view:

- Top control bar with route selector, device preset selector, orientation toggle, reload button, and open-current-page link.
- Centered phone frame with an iPhone-like bezel, notch/safe-area styling, and an iframe viewport.
- Device presets for at least iPhone SE, iPhone 14/15, Pixel 7, and a narrow custom stress preset.
- A compact status line showing current route and rendered viewport dimensions.

The workspace should feel like an internal tool: dense, clear, and utilitarian. It should not look like a public landing page.

## Access And Safety

The route should be hard to expose accidentally in production. The safest default is:

- Available during local development.
- In production, render a not-found response unless an explicit environment flag enables it.

This keeps the workspace useful for development without creating an unintended public inspection page.

## Mobile Compatibility Fixes

The initial mobile pass should focus on shared and high-traffic surfaces:

- Replace the current mobile header behavior with a real mobile navigation drawer that includes all primary nav links and product trial links.
- Keep the header compact and touch-friendly on phones.
- Ensure Atlas and Work product visuals degrade gracefully on phones through static, stacked, or simplified compositions where needed.
- Reduce mobile section padding and hero text sizes where existing clamp values still feel too large.
- Prevent common horizontal overflow sources from fixed widths, long labels, and CTA rows.

## Architecture

- Implement the workspace as a small client component under the app router.
- Keep phone presets and route definitions as local constants in the preview component unless reuse becomes necessary.
- The iframe `src` should be derived from a known route list, not arbitrary user input.
- Use existing design tokens and typography where useful, but keep the workspace visually distinct as a development tool.
- Keep mobile nav changes inside `src/components/operator-shell.tsx` so all marketing pages benefit.
- Keep product-page mobile fixes close to the existing product/work components and global CSS rules that already own those visuals.

## Data Flow

The preview workspace has only local UI state:

- selected route
- selected device preset
- orientation
- iframe refresh key

Changing controls updates the iframe URL or frame dimensions. The embedded site remains the real app route, so responsive behavior is the same code path users see.

## Error Handling

- If an iframe route fails to load, the browser will show the embedded error state; the workspace should still keep controls usable.
- If a selected route is unavailable, the route selector should only allow known route values.
- The open-current-page link should point to the selected route in the same origin.

## Testing And Verification

Use a combination of automated and visual checks:

- Run existing unit tests.
- Run lint/build if the change touches shared shell or page rendering.
- Start the dev server and open `/phone-preview`.
- Inspect the starter routes in iPhone SE and iPhone 14/15 presets.
- Verify the mobile nav drawer can open, close, and navigate.
- Check for obvious horizontal overflow and clipped CTA text at narrow widths.

## Rollout

Ship the preview workspace and the first mobile fixes together. After the workspace exists, use it as the baseline for future mobile polish passes across lower-traffic pages and long-form content.
