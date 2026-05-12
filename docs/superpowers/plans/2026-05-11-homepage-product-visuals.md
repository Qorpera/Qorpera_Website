# Homepage Product Visuals Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a two-card Atlas and Work visual band to the homepage immediately after the hero.

**Architecture:** Reuse the existing Atlas and Work illustration systems through compact exported wrappers, then compose them in `LandingClient` with homepage-specific copy and links. Keep layout and cropping CSS in `globals.css` so the product-page visuals remain unchanged.

**Tech Stack:** Next.js App Router, React client components, Tailwind utility classes, global CSS animation assets, Vitest source contract tests.

---

### Task 1: Homepage Visual Contract

**Files:**
- Create: `src/app/__tests__/homepage-product-visuals.test.ts`
- Modify: `src/app/landing-client.tsx`
- Modify: `src/lib/homepage-i18n.ts`
- Modify: `src/components/product-detail-page.tsx`
- Modify: `src/components/work-detail-page.tsx`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Write the failing test**

```ts
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("homepage product visual band", () => {
  test("places compact Atlas and Work visuals after the hero", () => {
    const landing = readRepoFile("src/app/landing-client.tsx");
    const homepageCopy = readRepoFile("src/lib/homepage-i18n.ts");
    const productPage = readRepoFile("src/components/product-detail-page.tsx");
    const workPage = readRepoFile("src/components/work-detail-page.tsx");
    const css = readRepoFile("src/app/globals.css");

    expect(landing).toContain("AtlasHomepageVisual");
    expect(landing).toContain("WorkHomepageVisual");
    expect(landing).toContain("homepage-product-visuals");
    expect(landing).toContain("href=\"/atlas\"");
    expect(landing).toContain("href=\"/work\"");
    expect(landing.indexOf("homepage-product-visuals")).toBeGreaterThan(landing.indexOf("Hero"));
    expect(landing.indexOf("homepage-product-visuals")).toBeLessThan(landing.indexOf("01 & 02"));

    expect(homepageCopy).toContain("visuals_kicker");
    expect(homepageCopy).toContain("visuals_atlas_title");
    expect(homepageCopy).toContain("visuals_work_title");
    expect(homepageCopy).toContain("visuals_atlas_body");
    expect(homepageCopy).toContain("visuals_work_body");

    expect(productPage).toContain("export function AtlasHomepageVisual");
    expect(productPage).toContain("lockedExpanded");
    expect(workPage).toContain("export function WorkHomepageVisual");
    expect(workPage).toContain("WorkMachineFigure");

    expect(css).toContain(".homepage-product-visuals");
    expect(css).toContain(".homepage-product-visual-card");
    expect(css).toContain(".homepage-atlas-visual");
    expect(css).toContain(".homepage-work-visual");
    expect(css).toContain("@media (max-width: 760px)");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- src/app/__tests__/homepage-product-visuals.test.ts`

Expected: FAIL because `homepage-product-visuals`, `AtlasHomepageVisual`, and `WorkHomepageVisual` are not present yet.

- [ ] **Step 3: Export compact visual wrappers**

Modify `src/components/product-detail-page.tsx` so `AtlasContextMachineSection` accepts a `lockedExpanded` prop and export `AtlasHomepageVisual`.

Modify `src/components/work-detail-page.tsx` so the existing Work figure markup lives in `WorkMachineFigure`, then export `WorkHomepageVisual`.

- [ ] **Step 4: Render homepage visual band**

Modify `src/app/landing-client.tsx` to import both compact visuals and render a two-card section immediately after the hero section.

Add localized copy keys in `src/lib/homepage-i18n.ts` for the band kicker, product titles, product body copy, and links.

- [ ] **Step 5: Add responsive CSS**

Modify `src/app/globals.css` to style `.homepage-product-visuals`, `.homepage-product-visual-card`, `.homepage-atlas-visual`, and `.homepage-work-visual` with fixed-height cropped previews on desktop and stacked previews on mobile.

- [ ] **Step 6: Verify**

Run:

```bash
npm test -- src/app/__tests__/homepage-product-visuals.test.ts
npm run lint
npm run build
```

Expected: all commands exit 0.
