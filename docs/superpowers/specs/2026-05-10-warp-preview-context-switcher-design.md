# Warp Preview Context Switcher Design

## Objective

Build a local Windows helper that keeps the visual preview aligned with the active Warp tab. When the user switches to a Warp tab named for a task, such as "Work Illustration", the helper should automatically switch a dedicated Chrome preview window to the matching local URL, such as `http://localhost:3000/work`.

The goal is to remove the repeated browser-tab hunt when moving between several Warp work tabs and several browser tabs.

## Current Context

Qorpera development happens in Warp on Windows. Several Warp tabs may be open for the same repo or related Qorpera folders. The user keeps meaningful Warp tab titles, and Windows exposes the active Warp tab title as the Warp process `MainWindowTitle`.

Warp does not expose its internal tab UI through Windows UI Automation on this machine. The visible accessibility tree for the Warp window is opaque, but the window title changes with the active tab. That makes the active tab title the most reliable local trigger.

## Scope

- Add a background watcher script for Windows.
- Detect when Warp is the foreground window.
- Read Warp's active window title.
- Map known Warp tab titles to preview URLs.
- Use a dedicated Chrome debugging profile/window for previews.
- Switch the dedicated Chrome preview window to the mapped URL when the active Warp tab changes.
- Keep keyboard focus in Warp by default.

## Non-Goals

- Do not embed a live browser preview inside Warp.
- Do not build a general browser tab manager.
- Do not infer preview URLs from arbitrary terminal output.
- Do not require a new worktree strategy or port strategy.
- Do not change the Qorpera web app render behavior.

## Configuration

Use a small JSON file, proposed as `.runtime/preview-watch.json`, so the mappings can be adjusted without editing the watcher:

```json
{
  "chromeDebugPort": 9223,
  "chromeProfileDir": ".runtime/chrome-preview-profile",
  "defaultFocusMode": "keep-warp",
  "mappings": [
    {
      "titleContains": "Work Illustration",
      "url": "http://localhost:3000/work"
    }
  ]
}
```

Mapping should use case-insensitive substring matching on the active Warp title. The first match wins.

## Runtime Behavior

The watcher loop runs every 250-400ms:

1. Read the foreground window handle through Win32 APIs.
2. Confirm the foreground process is `warp`.
3. Read the active Warp process window title.
4. If the title changed, find the matching configured preview URL.
5. Ensure Chrome is running with `--remote-debugging-port` and the dedicated profile.
6. Use Chrome DevTools Protocol to find an existing preview tab with that URL, activate it if present, or create it if missing.
7. Keep focus in Warp unless the config explicitly requests bringing Chrome forward.

The watcher should ignore unknown Warp titles. It should also avoid repeated browser calls when the Warp title has not changed.

## Chrome Control

Use Chrome DevTools Protocol over `http://127.0.0.1:<port>/json`:

- `GET /json/list` to inspect existing tabs.
- `PUT /json/new?<url>` to create a new tab if needed.
- `/json/activate/<id>` to activate the tab in the dedicated Chrome window.

Chrome should be launched with:

- `--remote-debugging-port=<port>`
- `--user-data-dir=<profileDir>`
- `--new-window`
- a neutral initial URL such as `about:blank` or the first mapped URL

The dedicated profile keeps preview automation separate from the user's main browsing session.

## Error Handling

- If Chrome is missing at the default path, print a clear message and exit.
- If the config file is missing, create a starter config with the Work illustration mapping.
- If the configured URL is unreachable, still switch/open it; the browser will show the connection state.
- If Chrome DevTools is not ready immediately after launch, retry briefly before giving up.
- If Warp is not foreground, the watcher should do nothing.

## Security

The debugging port is bound to localhost only and uses a dedicated Chrome profile. The script should not expose local browsing sessions or automate the user's normal Chrome profile.

## Verification

- Start the watcher.
- Switch to a Warp tab titled "Work Illustration".
- Confirm the dedicated Chrome preview window activates or opens `http://localhost:3000/work`.
- Switch to an unmapped Warp tab and confirm the preview does not change.
- Switch back to "Work Illustration" and confirm it does not create duplicate preview tabs.
- Confirm Warp keeps keyboard focus by default.

