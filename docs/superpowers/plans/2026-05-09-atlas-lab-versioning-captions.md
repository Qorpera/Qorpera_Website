# Atlas Lab Versioning and Captions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add revert, version snapshots, font dropdowns, and editable caption components to the Atlas demo component lab.

**Architecture:** Keep the local-dev file-backed config editor. Extend the writer/API from single numeric updates to validated strings, bulk updates, active-component revert writes, and version snapshot writes. Move caption content and transition settings into component config so the lab and live demo share one source.

**Tech Stack:** Next.js App Router, React client components, TypeScript config modules, Vitest source and writer tests.

---

### Task 1: Writer and API Contract

**Files:**
- Modify: `src/lib/atlas-showcase-config-writer.ts`
- Modify: `src/app/api/demos/atlas-showcase/config/route.ts`
- Test: `src/lib/__tests__/atlas-showcase-config-writer.test.ts`

- [ ] **Step 1: Write failing tests** for string validation, font validation, caption text replacement, bulk updates, and snapshot creation.
- [ ] **Step 2: Run** `npm test -- src/lib/__tests__/atlas-showcase-config-writer.test.ts` and confirm the tests fail because the writer only accepts numeric single-field updates.
- [ ] **Step 3: Implement writer support** for `value: number | string`, allowed string fields, `applyAtlasComponentConfigUpdates`, and `saveAtlasComponentConfigVersion`.
- [ ] **Step 4: Update API** to accept `{ action: "update", updates: [...] }` and `{ action: "save-version" }`, while keeping the existing single update payload working.
- [ ] **Step 5: Run** `npm test -- src/lib/__tests__/atlas-showcase-config-writer.test.ts` and confirm it passes.

### Task 2: Caption Config Wiring

**Files:**
- Create: `src/motion/atlas/component-config/captions.config.ts`
- Modify: `src/motion/atlas/component-config/index.ts`
- Modify: `src/motion/atlas/AtlasShowcase.tsx`
- Test: `src/motion/atlas/__tests__/atlas-component-config.test.ts`

- [ ] **Step 1: Write failing tests** that assert caption config exports screen captions, workspace captions, transition settings, and that `AtlasShowcase.tsx` consumes `atlasCaptionConfig`.
- [ ] **Step 2: Run** `npm test -- src/motion/atlas/__tests__/atlas-component-config.test.ts` and confirm the caption assertions fail.
- [ ] **Step 3: Create caption config** with current hard-coded caption content and transition defaults.
- [ ] **Step 4: Wire Atlas demo** to render `CaptionScreen` and `WorkspaceCaption` from `atlasCaptionConfig`.
- [ ] **Step 5: Run** the targeted Atlas config tests and confirm they pass.

### Task 3: Component Lab UI

**Files:**
- Modify: `src/app/demos/atlas-showcase/component-lab.tsx`
- Modify: `src/app/demos/atlas-showcase/__tests__/component-lab-source.test.ts`

- [ ] **Step 1: Write failing source tests** for `Captions`, `Save version`, `Revert`, `FontSelect`, and caption API update paths.
- [ ] **Step 2: Run** `npm test -- src/app/demos/atlas-showcase/__tests__/component-lab-source.test.ts` and confirm the tests fail.
- [ ] **Step 3: Add lab state and controls** for captions, font dropdowns, active-component revert, and version snapshot action.
- [ ] **Step 4: Run** the component lab source tests and confirm they pass.

### Task 4: Verification

**Files:**
- No new source files.

- [ ] **Step 1: Run** `npm test`.
- [ ] **Step 2: Run** `npm run lint`.
- [ ] **Step 3: Run** `npm run build`.
- [ ] **Step 4: Smoke check** `http://127.0.0.1:3000/demos/atlas-showcase` returns `200` and contains `Components`.
