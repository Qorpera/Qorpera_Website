# Atlas Component Lab Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a dev-only component lab inside `/demos/atlas-showcase` where Logo mark and Status check settings are edited in focused previews and saved into source-backed config used by the real demo.

**Architecture:** Move the tunable values for Logo mark and Status check into typed config modules. The Remotion demo and the component lab import the same config. A dev-only route handler writes whitelisted field updates back to those config modules using deterministic TypeScript serialization.

**Tech Stack:** Next.js App Router route handlers, React client components, Remotion React components, Vitest node tests, TypeScript source config files.

---

### Task 1: Source-Backed Config Modules

**Files:**
- Create: `src/motion/atlas/config/logo-mark.config.ts`
- Create: `src/motion/atlas/config/status-check.config.ts`
- Create: `src/motion/atlas/config/index.ts`
- Modify: `src/motion/atlas/AtlasShowcase.tsx`
- Test: `src/motion/atlas/__tests__/atlas-component-config.test.ts`

- [ ] **Step 1: Write the failing config test**

```ts
import { describe, expect, test } from "vitest";
import { atlasLogoMarkConfig, atlasStatusCheckConfig } from "@/motion/atlas/config";

describe("Atlas component lab config", () => {
  test("exposes logo mark defaults used by the opening scene and status checks", () => {
    expect(atlasLogoMarkConfig.opening).toMatchObject({
      markSize: 118,
      tileSize: 27,
      sideSpread: 2,
    });
    expect(atlasLogoMarkConfig.status).toMatchObject({
      markSize: 118,
      tileSize: 24,
      planningEyeScaleBoost: 0,
    });
  });

  test("exposes status check typography and timing defaults", () => {
    expect(atlasStatusCheckConfig.text).toMatchObject({
      fontSize: 68,
      fontWeight: 700,
      letterSpacing: 1.2,
      lineHeight: 1.16,
    });
    expect(atlasStatusCheckConfig.states.map((state) => state.label)).toEqual([
      "Reading",
      "Mapping",
      "Writing",
    ]);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/motion/atlas/__tests__/atlas-component-config.test.ts`

Expected: FAIL because `@/motion/atlas/config` does not exist.

- [ ] **Step 3: Add config modules**

Create `logo-mark.config.ts` with `atlasLogoMarkConfig` containing `opening`, `status`, `workspaceChrome`, and `celebration` values that match the current demo.

Create `status-check.config.ts` with `atlasStatusCheckConfig` containing `text`, `layout`, `logo`, and `states` values that match the current demo.

Create `index.ts` that re-exports both configs and their types.

- [ ] **Step 4: Wire `AtlasShowcase.tsx` to configs**

Replace hard-coded values only for:

- opening logo mark props
- status-check logo mark props
- status-check text style values
- status-check state labels and start/end frames

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- src/motion/atlas/__tests__/atlas-component-config.test.ts`

Expected: PASS.

### Task 2: Dev-Only Config Writer and API Route

**Files:**
- Create: `src/lib/atlas-showcase-config-writer.ts`
- Create: `src/app/api/demos/atlas-showcase/config/route.ts`
- Test: `src/lib/__tests__/atlas-showcase-config-writer.test.ts`

- [ ] **Step 1: Write failing writer tests**

```ts
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import {
  applyAtlasComponentConfigUpdate,
  validateAtlasComponentConfigUpdate,
} from "@/lib/atlas-showcase-config-writer";

describe("Atlas component config writer", () => {
  test("rejects unknown targets and fields", () => {
    expect(() =>
      validateAtlasComponentConfigUpdate({ target: "unknown", field: "text.fontSize", value: 70 })
    ).toThrow("Unknown config target");

    expect(() =>
      validateAtlasComponentConfigUpdate({ target: "status-check", field: "text.unknown", value: 70 })
    ).toThrow("Unknown config field");
  });

  test("rewrites one allowed status config field without changing other content", () => {
    const dir = mkdtempSync(join(tmpdir(), "atlas-config-"));
    const file = join(dir, "status-check.config.ts");
    writeFileSync(
      file,
      [
        "export const atlasStatusCheckConfig = {",
        "  text: {",
        "    fontSize: 68,",
        "    fontWeight: 700,",
        "  },",
        "} as const;",
        "",
      ].join("\\n")
    );

    applyAtlasComponentConfigUpdate(
      { target: "status-check", field: "text.fontSize", value: 72 },
      { "status-check": file }
    );

    const updated = readFileSync(file, "utf8");
    expect(updated).toContain("fontSize: 72");
    expect(updated).toContain("fontWeight: 700");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/lib/__tests__/atlas-showcase-config-writer.test.ts`

Expected: FAIL because the writer module does not exist.

- [ ] **Step 3: Implement writer**

Implement:

- `validateAtlasComponentConfigUpdate(payload)`
- `applyAtlasComponentConfigUpdate(payload, paths?)`
- numeric min/max validation for whitelisted fields
- string replacement for deterministic config lines such as `fontSize: 68,`
- no arbitrary paths or arbitrary source text

- [ ] **Step 4: Add route handler**

Create `POST /api/demos/atlas-showcase/config`.

Behavior:

- reject production with HTTP 403
- parse JSON payload
- validate and apply update
- return `{ ok: true }` or `{ ok: false, error }`

- [ ] **Step 5: Run writer test to verify it passes**

Run: `npm test -- src/lib/__tests__/atlas-showcase-config-writer.test.ts`

Expected: PASS.

### Task 3: Component Lab UI

**Files:**
- Create: `src/app/demos/atlas-showcase/component-lab.tsx`
- Modify: `src/app/demos/atlas-showcase/preview-client.tsx`
- Modify: `src/motion/atlas/AtlasShowcase.tsx`
- Test: `src/app/demos/atlas-showcase/__tests__/component-lab-source.test.ts`

- [ ] **Step 1: Write failing source-level UI test**

```ts
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";

const previewSource = readFileSync(
  fileURLToPath(new URL("../preview-client.tsx", import.meta.url)),
  "utf8"
);
const labSource = readFileSync(
  fileURLToPath(new URL("../component-lab.tsx", import.meta.url)),
  "utf8"
);

describe("Atlas component lab wiring", () => {
  test("adds a Components mode to the Atlas showcase workspace", () => {
    expect(previewSource).toContain("Components");
    expect(previewSource).toContain("<AtlasComponentLab");
  });

  test("saves edits through the dev-only config API", () => {
    expect(labSource).toContain("/api/demos/atlas-showcase/config");
    expect(labSource).toContain("Logo mark");
    expect(labSource).toContain("Status check");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/app/demos/atlas-showcase/__tests__/component-lab-source.test.ts`

Expected: FAIL because `component-lab.tsx` does not exist and preview has no Components mode.

- [ ] **Step 3: Export reusable demo pieces**

Export `AtlasMark` from `AtlasShowcase.tsx` so the lab can render the real logo mark implementation.

If needed, export a compact status-check preview helper that uses the same config values without broad refactoring.

- [ ] **Step 4: Build component lab**

Create `AtlasComponentLab` client component with:

- left component selector for `Logo mark` and `Status check`
- center isolated preview canvas
- right controls
- lower keyframe/source summary strip
- compact full-demo preview using `AtlasShowcaseFrame`
- save state labels: `Idle`, `Writing`, `Saved`, `Error`

- [ ] **Step 5: Add mode switch to existing preview page**

Modify `AtlasShowcasePreview` to include `Timeline` and `Components` buttons.

When `Timeline` is active, preserve the current player, beat buttons, and reference library.

When `Components` is active, render `AtlasComponentLab` and keep the full demo frame state available for context.

- [ ] **Step 6: Run UI source test**

Run: `npm test -- src/app/demos/atlas-showcase/__tests__/component-lab-source.test.ts`

Expected: PASS.

### Task 4: Verification

**Files:**
- Modify only files touched in Tasks 1-3 if verification exposes issues.

- [ ] **Step 1: Run targeted tests**

Run:

```bash
npm test -- src/motion/atlas/__tests__/atlas-component-config.test.ts src/lib/__tests__/atlas-showcase-config-writer.test.ts src/app/demos/atlas-showcase/__tests__/component-lab-source.test.ts src/motion/atlas/__tests__/atlas-showcase-style.test.ts
```

Expected: PASS for all targeted Atlas/component-lab tests.

- [ ] **Step 2: Run lint**

Run: `npm run lint`

Expected: PASS.

- [ ] **Step 3: Check route response**

Run:

```powershell
Invoke-WebRequest -Uri 'http://127.0.0.1:3000/demos/atlas-showcase' -UseBasicParsing -TimeoutSec 30
```

Expected: HTTP 200 and title `Atlas Showcase Motion Workspace | Qorpera`.

- [ ] **Step 4: Document known unrelated failures**

If full `npm test` still fails on the pre-existing `/learn/faq` sitemap expectation, report it separately and do not treat it as part of this feature.
