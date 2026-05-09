# Atlas Lab Versioning and Captions Design

## Goal

Extend the Atlas component lab so editable component work can be reverted, snapshotted, and expanded to caption components without breaking the existing direct wiring to the live demo.

## Scope

- Add `Revert` and `Save version` controls to the component lab.
- Add approved font dropdowns for editable text components.
- Move Atlas caption content and caption transition settings into component config.
- Add a `Captions` component group with focused preview and controls for interstitial captions and bottom workspace captions.
- Keep all edits local-dev only through the existing config API.

## Architecture

The existing file-backed config flow stays in place. The lab edits draft state, then calls the dev-only API. The API validates each field and rewrites the TypeScript config files. Version saving writes timestamped snapshots into `src/motion/atlas/component-config/versions/`.

Caption content moves from hard-coded props and arrays in `AtlasShowcase.tsx` into `captions.config.ts`. The real demo and lab both import this config, so lab changes are immediately reflected in the demo after the config file is rewritten and Next refreshes.

## Component Lab UX

The lab keeps its three-column workspace. The left rail gains `Captions`. The header gains `Revert` and `Save version` controls near the save indicator. `Revert` applies only to the active component, restoring the imported defaults for that component and writing those values back through the API. `Save version` snapshots all editable config files.

The `Status check` controls add a font dropdown. The `Captions` controls provide selectors for caption type and caption item, text inputs for content, numeric controls for timing and transitions, and a font dropdown for caption text.

## Validation

The config writer accepts validated numeric and string values. String fields are allowed only for known text fields. Font fields must match the approved font option list. Arbitrary object paths, unknown targets, unknown fields, and out-of-range values continue to be rejected.

## Testing

Tests cover writer validation, string replacement, version snapshots, lab source wiring, and Atlas source/config wiring for captions. Existing Atlas style tests remain focused on the live demo consuming component config values.
