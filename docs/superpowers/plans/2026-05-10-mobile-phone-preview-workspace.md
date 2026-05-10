# Mobile Phone Preview Workspace Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a local phone-preview workspace and make the shared marketing site materially usable on phone widths.

**Architecture:** Add a gated App Router route at `/phone-preview` that renders a focused client workspace with whitelisted routes and phone-device presets. Improve the shared marketing shell with a real mobile navigation drawer, then add targeted mobile CSS/page fixes for the highest-risk Atlas, Work, and landing surfaces.

**Tech Stack:** Next.js App Router, React client components, Tailwind utility classes, global CSS, Vitest source contract tests, Browser visual verification.

---

## File Structure

- Create: `src/app/phone-preview/page.tsx`
  - Server route wrapper. Gates production access unless `ENABLE_PHONE_PREVIEW=true`.
- Create: `src/app/phone-preview/phone-preview-workspace.tsx`
  - Client workspace UI, device presets, route whitelist, iframe rendering.
- Create: `src/app/__tests__/phone-preview-workspace.test.ts`
  - Source contract tests for route gating, whitelisted routes, iframe sandbox decisions, and controls.
- Create: `src/app/__tests__/mobile-shell-content.test.ts`
  - Source contract tests that ensure the mobile drawer exposes full navigation and trial links.
- Modify: `src/components/operator-shell.tsx`
  - Add mobile menu state, drawer UI, body scroll lock while open, and complete mobile navigation.
- Modify: `src/app/landing-client.tsx`
  - Remove phone overflow risk from nowrap hero emphasis and slightly tighten mobile spacing.
- Modify: `src/app/globals.css`
  - Add shared mobile overflow guard and phone-specific Atlas/Work visual simplifications.
- Modify: `src/app/__tests__/work-page-content.test.ts`
  - Extend existing Work visual contract with mobile CSS expectations.
- Create: `src/app/__tests__/mobile-responsive-content.test.ts`
  - Source contract tests for landing and product mobile behavior.

## Task 1: Phone Preview Workspace Route And Contracts

**Files:**
- Create: `src/app/__tests__/phone-preview-workspace.test.ts`
- Create: `src/app/phone-preview/page.tsx`
- Create: `src/app/phone-preview/phone-preview-workspace.tsx`

- [ ] **Step 1: Write the failing source contract test**

Create `src/app/__tests__/phone-preview-workspace.test.ts`:

```ts
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("phone preview workspace", () => {
  test("gates the workspace from accidental production exposure", () => {
    const page = readRepoFile("src/app/phone-preview/page.tsx");

    expect(page).toContain("process.env.NODE_ENV === \"production\"");
    expect(page).toContain("process.env.ENABLE_PHONE_PREVIEW !== \"true\"");
    expect(page).toContain("notFound()");
    expect(page).toContain("<PhonePreviewWorkspace />");
  });

  test("renders a whitelisted iframe workspace with phone controls", () => {
    const workspace = readRepoFile("src/app/phone-preview/phone-preview-workspace.tsx");

    for (const route of [
      "/",
      "/atlas",
      "/work",
      "/ai-check",
      "/data-hosting",
      "/use-cases",
      "/documents",
      "/signup",
      "/contact",
      "/about",
    ]) {
      expect(workspace).toContain(`path: "${route}"`);
    }

    expect(workspace).toContain("DEVICE_PRESETS");
    expect(workspace).toContain("iPhone SE");
    expect(workspace).toContain("iPhone 14 / 15");
    expect(workspace).toContain("Pixel 7");
    expect(workspace).toContain("Narrow stress");
    expect(workspace).toContain("orientation");
    expect(workspace).toContain("setRefreshKey");
    expect(workspace).toContain("<iframe");
    expect(workspace).toContain("sandbox=\"allow-scripts allow-same-origin allow-forms allow-popups\"");
    expect(workspace).toContain("src={frameSrc}");
    expect(workspace).toContain("Open page");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run:

```bash
npm test -- src/app/__tests__/phone-preview-workspace.test.ts
```

Expected: FAIL because `src/app/phone-preview/page.tsx` and `src/app/phone-preview/phone-preview-workspace.tsx` do not exist.

- [ ] **Step 3: Add the gated route**

Create `src/app/phone-preview/page.tsx`:

```tsx
import { notFound } from "next/navigation";
import { PhonePreviewWorkspace } from "./phone-preview-workspace";

export const metadata = {
  title: "Phone Preview Workspace | Qorpera",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PhonePreviewPage() {
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_PHONE_PREVIEW !== "true") {
    notFound();
  }

  return <PhonePreviewWorkspace />;
}
```

- [ ] **Step 4: Add the client workspace**

Create `src/app/phone-preview/phone-preview-workspace.tsx`:

```tsx
"use client";

import { useMemo, useState } from "react";

type RouteOption = {
  label: string;
  path: string;
};

type DevicePreset = {
  label: string;
  width: number;
  height: number;
};

const ROUTES: RouteOption[] = [
  { label: "Home", path: "/" },
  { label: "Atlas", path: "/atlas" },
  { label: "Work", path: "/work" },
  { label: "AI Check", path: "/ai-check" },
  { label: "Data & Hosting", path: "/data-hosting" },
  { label: "Use cases", path: "/use-cases" },
  { label: "Documents", path: "/documents" },
  { label: "Signup", path: "/signup" },
  { label: "Contact", path: "/contact" },
  { label: "About", path: "/about" },
];

const DEVICE_PRESETS: DevicePreset[] = [
  { label: "iPhone SE", width: 375, height: 667 },
  { label: "iPhone 14 / 15", width: 393, height: 852 },
  { label: "Pixel 7", width: 412, height: 915 },
  { label: "Narrow stress", width: 320, height: 720 },
];

export function PhonePreviewWorkspace() {
  const [routePath, setRoutePath] = useState(ROUTES[0].path);
  const [deviceLabel, setDeviceLabel] = useState(DEVICE_PRESETS[1].label);
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
  const [refreshKey, setRefreshKey] = useState(0);

  const selectedRoute = ROUTES.find((route) => route.path === routePath) ?? ROUTES[0];
  const selectedDevice = DEVICE_PRESETS.find((device) => device.label === deviceLabel) ?? DEVICE_PRESETS[1];
  const frameWidth = orientation === "portrait" ? selectedDevice.width : selectedDevice.height;
  const frameHeight = orientation === "portrait" ? selectedDevice.height : selectedDevice.width;
  const frameSrc = useMemo(() => `${selectedRoute.path}?phone-preview=${refreshKey}`, [selectedRoute.path, refreshKey]);

  return (
    <main className="min-h-screen bg-[#ebe4d6] px-4 py-5 font-sans text-[var(--ink)] sm:px-6">
      <section className="mx-auto flex w-full max-w-[1380px] flex-col gap-4">
        <header className="flex flex-col gap-3 border border-[var(--border)] bg-[#fffdf7] p-4 shadow-[0_18px_50px_-34px_rgba(15,17,23,0.45)] lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[2px] text-[var(--ink-muted)]">Internal workspace</p>
            <h1 className="mt-1 text-[26px] font-black leading-none tracking-[-0.04em] sm:text-[34px]">
              Phone preview
            </h1>
          </div>
          <p className="max-w-[560px] text-[13px] leading-relaxed text-[var(--ink-soft)]">
            Inspect real Qorpera routes inside phone-sized iframe frames. Use this while tuning mobile layout, navigation, and overflow.
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-[310px_minmax(0,1fr)]">
          <aside className="border border-[var(--border)] bg-[#fffdf7] p-4">
            <div className="grid gap-3">
              <label className="grid gap-1 text-[12px] font-bold uppercase tracking-[1.3px] text-[var(--ink-muted)]">
                Route
                <select
                  className="h-10 border border-[var(--border)] bg-white px-3 text-[14px] font-semibold normal-case tracking-normal text-[var(--ink)]"
                  value={routePath}
                  onChange={(event) => setRoutePath(event.target.value)}
                >
                  {ROUTES.map((route) => (
                    <option key={route.path} value={route.path}>
                      {route.label} ({route.path})
                    </option>
                  ))}
                </select>
              </label>

              <label className="grid gap-1 text-[12px] font-bold uppercase tracking-[1.3px] text-[var(--ink-muted)]">
                Device
                <select
                  className="h-10 border border-[var(--border)] bg-white px-3 text-[14px] font-semibold normal-case tracking-normal text-[var(--ink)]"
                  value={deviceLabel}
                  onChange={(event) => setDeviceLabel(event.target.value)}
                >
                  {DEVICE_PRESETS.map((device) => (
                    <option key={device.label} value={device.label}>
                      {device.label} ({device.width} x {device.height})
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  className={`h-10 border px-3 text-[13px] font-bold ${
                    orientation === "portrait" ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--border)] bg-white"
                  }`}
                  onClick={() => setOrientation("portrait")}
                >
                  Portrait
                </button>
                <button
                  type="button"
                  className={`h-10 border px-3 text-[13px] font-bold ${
                    orientation === "landscape" ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--border)] bg-white"
                  }`}
                  onClick={() => setOrientation("landscape")}
                >
                  Landscape
                </button>
              </div>

              <button
                type="button"
                className="h-10 border border-[var(--ink)] bg-white px-3 text-[13px] font-bold"
                onClick={() => setRefreshKey((key) => key + 1)}
              >
                Reload frame
              </button>
              <a
                className="inline-flex h-10 items-center justify-center border border-[var(--ink)] bg-[var(--ink)] px-3 text-[13px] font-bold text-white no-underline"
                href={selectedRoute.path}
                target="_blank"
                rel="noreferrer"
              >
                Open page
              </a>
            </div>

            <dl className="mt-5 grid gap-2 border-t border-[var(--border)] pt-4 text-[13px]">
              <div className="flex justify-between gap-3">
                <dt className="text-[var(--ink-muted)]">Viewport</dt>
                <dd className="font-bold">{frameWidth} x {frameHeight}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[var(--ink-muted)]">Route</dt>
                <dd className="font-bold">{selectedRoute.path}</dd>
              </div>
            </dl>
          </aside>

          <section className="overflow-auto border border-[var(--border)] bg-[#d8d0c1] p-5">
            <div className="mx-auto grid w-max justify-items-center gap-3">
              <div className="text-[12px] font-bold uppercase tracking-[1.5px] text-[var(--ink-soft)]">
                {selectedDevice.label} - {frameWidth} x {frameHeight}
              </div>
              <div
                className="relative rounded-[48px] border-[12px] border-[#111318] bg-[#111318] shadow-[0_34px_80px_-30px_rgba(15,17,23,0.78)]"
                style={{ width: frameWidth + 24, height: frameHeight + 24 }}
              >
                <div className="absolute left-1/2 top-0 z-10 h-7 w-[118px] -translate-x-1/2 rounded-b-[18px] bg-[#111318]" />
                <iframe
                  key={`${selectedRoute.path}-${refreshKey}-${orientation}-${deviceLabel}`}
                  title={`${selectedRoute.label} phone preview`}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  src={frameSrc}
                  className="h-full w-full rounded-[34px] border-0 bg-white"
                />
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
```

- [ ] **Step 5: Run the test to verify it passes**

Run:

```bash
npm test -- src/app/__tests__/phone-preview-workspace.test.ts
```

Expected: PASS.

- [ ] **Step 6: Commit Task 1**

Run:

```bash
git add src/app/__tests__/phone-preview-workspace.test.ts src/app/phone-preview/page.tsx src/app/phone-preview/phone-preview-workspace.tsx
git commit -m "feat: add phone preview workspace"
```

## Task 2: Complete Mobile Navigation

**Files:**
- Create: `src/app/__tests__/mobile-shell-content.test.ts`
- Modify: `src/components/operator-shell.tsx`

- [ ] **Step 1: Write the failing mobile shell contract test**

Create `src/app/__tests__/mobile-shell-content.test.ts`:

```ts
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("mobile marketing shell", () => {
  test("exposes complete navigation in a phone drawer", () => {
    const shell = readRepoFile("src/components/operator-shell.tsx");

    expect(shell).toContain("const ALL_MOBILE_LINKS");
    expect(shell).toContain("function MobileNav");
    expect(shell).toContain("aria-label=\"Open navigation\"");
    expect(shell).toContain("aria-label=\"Close navigation\"");
    expect(shell).toContain("document.body.style.overflow = \"hidden\"");
    expect(shell).toContain("setMobileOpen(false)");

    for (const href of [
      "/ai-check",
      "/data-hosting",
      "/atlas",
      "/work",
      "/learn/tutorials",
      "/learn/faq",
      "/use-cases",
      "/documents",
      "/about",
      "/research",
      "/news",
      "/signup?product=qorpera-atlas",
      "/signup?product=qorpera-work",
    ]) {
      expect(shell).toContain(`href: "${href}"`);
    }

    expect(shell).not.toContain("<div className=\"sm:hidden\">\\n            <TryQorperaMenu");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run:

```bash
npm test -- src/app/__tests__/mobile-shell-content.test.ts
```

Expected: FAIL because `MobileNav` and `ALL_MOBILE_LINKS` do not exist.

- [ ] **Step 3: Add mobile link helpers**

Modify `src/components/operator-shell.tsx` after `TRY_OPTIONS`:

```tsx
const ALL_MOBILE_LINKS: NavLeaf[] = [
  ...NAV.flatMap((item) => (isGroup(item) ? item.children : [item])),
  ...TRY_OPTIONS,
];
```

- [ ] **Step 4: Replace the mobile-only Try menu with a real drawer**

In `MarketingShell`, add state:

```tsx
const [mobileOpen, setMobileOpen] = useState(false);
```

Add this effect inside `MarketingShell` after `const { lang } = useLang();` and state:

```tsx
useEffect(() => {
  if (!mobileOpen) {
    return;
  }

  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  const onKey = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setMobileOpen(false);
    }
  };

  document.addEventListener("keydown", onKey);
  return () => {
    document.body.style.overflow = previousOverflow;
    document.removeEventListener("keydown", onKey);
  };
}, [mobileOpen]);
```

Replace:

```tsx
<div className="sm:hidden">
  <TryQorperaMenu lang={lang} />
</div>
```

with:

```tsx
<button
  type="button"
  aria-label="Open navigation"
  aria-expanded={mobileOpen}
  className="grid h-10 w-10 place-items-center border border-[var(--ink)]/15 bg-white/70 sm:hidden"
  onClick={() => setMobileOpen(true)}
>
  <span className="grid w-5 gap-1" aria-hidden="true">
    <span className="h-0.5 bg-[var(--ink)]" />
    <span className="h-0.5 bg-[var(--ink)]" />
    <span className="h-0.5 bg-[var(--ink)]" />
  </span>
</button>
```

Add below the closing `</header>`:

```tsx
{mobileOpen ? <MobileNav lang={lang} onClose={() => setMobileOpen(false)} /> : null}
```

- [ ] **Step 5: Add the mobile nav component**

Add this function before `TryQorperaMenu`:

```tsx
function MobileNav({ lang, onClose }: { lang: "da" | "en"; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] bg-[rgba(15,17,23,0.28)] backdrop-blur-[2px] sm:hidden" onClick={onClose}>
      <div
        className="absolute inset-x-3 top-3 max-h-[calc(100vh-1.5rem)] overflow-y-auto border border-[var(--ink)]/12 bg-[rgba(251,250,247,0.98)] p-5 shadow-[0_30px_70px_-34px_rgba(15,17,23,0.65)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <Link
            href="/"
            className="font-sans text-[19px] font-black leading-none tracking-[-0.03em] text-[var(--ink)] no-underline"
            onClick={onClose}
          >
            Qorpera
          </Link>
          <button
            type="button"
            aria-label="Close navigation"
            className="grid h-10 w-10 place-items-center border border-[var(--ink)]/15 bg-white"
            onClick={onClose}
          >
            <span className="text-2xl leading-none" aria-hidden="true">x</span>
          </button>
        </div>

        <nav className="grid gap-1 py-4" aria-label="Mobile navigation">
          {ALL_MOBILE_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-11 items-center justify-between border-b border-[var(--border)]/70 py-2 font-sans text-[18px] font-semibold leading-tight text-[var(--ink)] no-underline"
              onClick={onClose}
            >
              <span>{item[lang]}</span>
              <span className="text-[var(--ink-muted)]" aria-hidden="true">-&gt;</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
```

- [ ] **Step 6: Run the test to verify it passes**

Run:

```bash
npm test -- src/app/__tests__/mobile-shell-content.test.ts
```

Expected: PASS.

- [ ] **Step 7: Run lint for the shell**

Run:

```bash
npm run lint -- src/components/operator-shell.tsx
```

Expected: PASS with no React hook or undefined-name errors.

- [ ] **Step 8: Commit Task 2**

Run:

```bash
git add src/app/__tests__/mobile-shell-content.test.ts src/components/operator-shell.tsx
git commit -m "feat: add complete mobile navigation"
```

## Task 3: Mobile Responsive CSS And High-Risk Page Fixes

**Files:**
- Create: `src/app/__tests__/mobile-responsive-content.test.ts`
- Modify: `src/app/landing-client.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/app/__tests__/work-page-content.test.ts`

- [ ] **Step 1: Write the failing responsive contract test**

Create `src/app/__tests__/mobile-responsive-content.test.ts`:

```ts
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("mobile responsive contracts", () => {
  test("keeps the landing hero from forcing phone-width overflow", () => {
    const landing = readRepoFile("src/app/landing-client.tsx");

    expect(landing).toContain("sm:whitespace-nowrap");
    expect(landing).toContain("text-[clamp(32px,11vw,64px)]");
    expect(landing).toContain("px-5");
    expect(landing).not.toContain("className=\"whitespace-nowrap underline");
  });

  test("adds phone-specific visual simplification rules", () => {
    const css = readRepoFile("src/app/globals.css");

    expect(css).toContain("@media (max-width: 640px)");
    expect(css).toContain(".work-machine-scroll-shell");
    expect(css).toContain("--work-stage-height: 560px");
    expect(css).toContain(".work-input-chute");
    expect(css).toContain(".work-active-screen");
    expect(css).toContain(".atlas-machine-stage");
    expect(css).toContain(".atlas-chat-card");
    expect(css).toContain("max-width: 100%");
  });
});
```

- [ ] **Step 2: Extend the existing Work contract**

In `src/app/__tests__/work-page-content.test.ts`, add these expectations near the end of `uses a dedicated standalone Work hero and walkthrough CTA`:

```ts
expect(globalCss).toContain("@media (max-width: 640px)");
expect(globalCss).toContain("--work-stage-height: 560px");
expect(globalCss).toContain(".work-active-screen");
expect(globalCss).toContain(".work-screen-situation-card");
```

- [ ] **Step 3: Run tests to verify they fail**

Run:

```bash
npm test -- src/app/__tests__/mobile-responsive-content.test.ts src/app/__tests__/work-page-content.test.ts
```

Expected: FAIL because landing and mobile CSS changes are not present.

- [ ] **Step 4: Tighten the landing hero for phones**

In `src/app/landing-client.tsx`, change the top wrapper class from:

```tsx
<div className="mx-auto w-full max-w-7xl px-6 pb-24 pt-32 sm:pt-44 lg:px-10">
```

to:

```tsx
<div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-24 sm:px-6 sm:pt-44 lg:px-10">
```

Change the `h1` class from:

```tsx
className="max-w-[900px] font-sans text-[clamp(34px,4.5vw,64px)] font-black leading-[1.04] tracking-[-0.045em] text-[var(--ink)]"
```

to:

```tsx
className="max-w-[900px] font-sans text-[clamp(32px,11vw,64px)] font-black leading-[1.04] tracking-[-0.035em] text-[var(--ink)]"
```

Change the emphasis span class from:

```tsx
className="whitespace-nowrap underline decoration-[var(--ink)] underline-offset-[5px] decoration-[6px]"
```

to:

```tsx
className="sm:whitespace-nowrap underline decoration-[var(--ink)] underline-offset-[5px] decoration-[6px]"
```

- [ ] **Step 5: Add global mobile overflow guard and visual simplifications**

Append this block near the existing mobile media queries in `src/app/globals.css` after the current Work mobile rules and before Atlas rules if possible:

```css
@media (max-width: 640px) {
  html,
  body {
    max-width: 100%;
  }

  main,
  section,
  article,
  figure {
    max-width: 100%;
  }

  .work-machine-scroll-shell {
    --work-stage-height: 560px;
    min-height: auto;
  }

  .work-machine-sticky {
    position: static;
    top: auto;
  }

  .work-machine-visual {
    border-left: 0;
    border-right: 0;
  }

  .work-machine-stage {
    min-height: var(--work-stage-height);
  }

  .work-assembly-line {
    min-height: var(--work-stage-height);
    padding: 48px 12px 24px;
  }

  .work-input-chute {
    left: 12px;
    top: 86px;
    width: 92px;
    height: 96px;
  }

  .work-input-chute-core {
    width: 64px;
    height: 52px;
    gap: 6px;
    padding: 8px;
  }

  .work-input-port {
    width: 10px;
    height: 32px;
  }

  .work-conveyor {
    left: 28px;
    right: 22px;
    top: 43%;
    height: 78px;
  }

  .work-sorter-cell {
    left: 38%;
    top: 38%;
    transform: scale(0.72);
    transform-origin: center;
  }

  .work-draft-station {
    left: 58%;
    top: 38%;
    transform: scale(0.72);
    transform-origin: center;
  }

  .work-bundle,
  .work-draft-packet {
    transform: scale(0.82);
    transform-origin: center;
  }

  .work-active-screen {
    left: 50%;
    right: auto;
    bottom: 24px;
    width: min(330px, calc(100% - 24px));
    height: 246px;
    transform: translateX(-50%);
  }

  .work-screen-panel {
    height: 100%;
  }

  .work-screen-layout {
    grid-template-columns: 1fr;
  }

  .work-screen-sidebar {
    display: none;
  }

  .work-screen-situation-card {
    display: none;
  }

  .atlas-machine-stage {
    min-height: 640px;
  }

  .atlas-chat-card {
    top: 47%;
    width: min(320px, calc(100% - 28px));
    font-size: 0.95rem;
  }

  .atlas-chat-thread {
    padding: 12px;
  }

  .atlas-chat-bubble {
    font-size: 13px;
  }
}
```

- [ ] **Step 6: Run responsive tests to verify they pass**

Run:

```bash
npm test -- src/app/__tests__/mobile-responsive-content.test.ts src/app/__tests__/work-page-content.test.ts
```

Expected: PASS.

- [ ] **Step 7: Run all tests**

Run:

```bash
npm test
```

Expected: PASS.

- [ ] **Step 8: Commit Task 3**

Run:

```bash
git add src/app/__tests__/mobile-responsive-content.test.ts src/app/__tests__/work-page-content.test.ts src/app/landing-client.tsx src/app/globals.css
git commit -m "fix: improve phone responsive layouts"
```

## Task 4: Build And Browser Verification

**Files:**
- No code files expected unless verification exposes a concrete issue.

- [ ] **Step 1: Run lint**

Run:

```bash
npm run lint
```

Expected: PASS.

- [ ] **Step 2: Run production build**

Run:

```bash
npm run build
```

Expected: PASS. If the build fails because `/phone-preview` references browser-only APIs at server render time, move those APIs into event handlers/effects and rerun.

- [ ] **Step 3: Start local dev server**

Run:

```bash
npm run dev
```

Expected: dev server starts on `http://localhost:3000` unless another process already owns the port. If port 3000 is busy, run `npm run dev -- --port 3002`.

- [ ] **Step 4: Open the workspace in Browser**

Open:

```text
http://localhost:3000/phone-preview
```

Expected: workspace loads with the phone frame and no console errors.

- [ ] **Step 5: Verify key phone presets and routes**

In the workspace, inspect:

- iPhone SE: `/`, `/atlas`, `/work`
- iPhone 14 / 15: `/ai-check`, `/data-hosting`, `/use-cases`, `/documents`
- Pixel 7: `/signup`, `/contact`, `/about`

Expected:

- no visible horizontal page overflow inside the frame
- mobile header shows the menu button
- mobile menu opens and includes all primary routes
- calls to action are readable and tappable
- Atlas and Work visuals do not block the page or clip the primary content

- [ ] **Step 6: Fix verification issues with narrow patches**

If Browser verification exposes a concrete issue, patch only the affected file and add a source contract expectation when practical. Re-run:

```bash
npm test
npm run lint
npm run build
```

Expected: PASS.

- [ ] **Step 7: Commit verification fixes or final verification note**

If fixes were needed:

```bash
git add <changed-files>
git commit -m "fix: address phone preview verification findings"
```

If no fixes were needed, do not create an empty commit.

## Self-Review

- Spec coverage:
  - Local/internal phone preview route: Task 1.
  - Whitelisted routes and device presets: Task 1.
  - Orientation, reload, open-current-page controls: Task 1.
  - Mobile navigation drawer: Task 2.
  - High-risk mobile layout fixes: Task 3.
  - Tests, build, and visual phone verification: Task 4.
- Placeholder scan:
  - No placeholder markers or unspecified implementation steps remain.
- Type consistency:
  - `RouteOption`, `DevicePreset`, `orientation`, `refreshKey`, and `frameSrc` names are defined before use.
  - `MobileNav` receives `lang` and `onClose`; drawer links and close controls call `onClose`.
