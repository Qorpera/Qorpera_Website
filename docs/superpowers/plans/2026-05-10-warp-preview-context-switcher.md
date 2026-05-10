# Warp Preview Context Switcher Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Windows watcher that switches a dedicated Chrome preview window when the active Warp tab title matches a configured preview route.

**Architecture:** A standalone PowerShell script reads the foreground window through Win32 APIs, matches Warp's active window title against `.runtime/preview-watch.json`, and controls a dedicated Chrome profile through Chrome DevTools Protocol. The script keeps focus in Warp by default and only updates Chrome when the active Warp title changes or Warp regains focus.

**Tech Stack:** PowerShell 5+, Win32 user32 APIs, Chrome DevTools Protocol over localhost, JSON config in `.runtime`.

---

### Task 1: Add The Watcher Script

**Files:**
- Create: `scripts/preview-watch.ps1`

- [ ] **Step 1: Create a PowerShell script with strict mode, parameters, defaults, and config creation**

Create `scripts/preview-watch.ps1` with this opening structure:

```powershell
param(
  [string]$ConfigPath = ".runtime\preview-watch.json",
  [switch]$Once,
  [switch]$VerboseLog
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$ResolvedConfigPath = if ([System.IO.Path]::IsPathRooted($ConfigPath)) {
  $ConfigPath
} else {
  Join-Path $RepoRoot $ConfigPath
}

function New-DefaultConfig {
  param([string]$Root)

  return [ordered]@{
    chromePath = "C:\Program Files\Google\Chrome\Application\chrome.exe"
    chromeDebugPort = 9223
    chromeProfileDir = ".runtime\chrome-preview-profile"
    pollMs = 300
    defaultFocusMode = "keep-warp"
    mappings = @(
      [ordered]@{
        titleContains = "Work Illustration"
        url = "http://localhost:3000/work"
      }
    )
  }
}

function Ensure-PreviewConfig {
  param([string]$Path)

  $dir = Split-Path -Parent $Path
  if (-not (Test-Path -LiteralPath $dir)) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
  }

  if (-not (Test-Path -LiteralPath $Path)) {
    $config = New-DefaultConfig -Root $RepoRoot
    $config | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath $Path -Encoding UTF8
    Write-Host "Created starter preview config at $Path"
  }

  return Get-Content -LiteralPath $Path -Raw | ConvertFrom-Json
}
```

- [ ] **Step 2: Add foreground window detection**

Append these functions:

```powershell
Add-Type @"
using System;
using System.Runtime.InteropServices;

public static class PreviewWatchUser32 {
  [DllImport("user32.dll")]
  public static extern IntPtr GetForegroundWindow();

  [DllImport("user32.dll")]
  public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint processId);

  [DllImport("user32.dll")]
  public static extern bool SetForegroundWindow(IntPtr hWnd);
}
"@

function Get-ForegroundProcessInfo {
  $handle = [PreviewWatchUser32]::GetForegroundWindow()
  if ($handle -eq [IntPtr]::Zero) {
    return $null
  }

  $processId = 0
  [void][PreviewWatchUser32]::GetWindowThreadProcessId($handle, [ref]$processId)
  if ($processId -eq 0) {
    return $null
  }

  $process = Get-Process -Id $processId -ErrorAction SilentlyContinue
  if (-not $process) {
    return $null
  }

  return [pscustomobject]@{
    Handle = $handle
    ProcessName = $process.ProcessName
    WindowTitle = $process.MainWindowTitle
  }
}
```

- [ ] **Step 3: Add title matching and path resolution**

Append:

```powershell
function Resolve-RepoRelativePath {
  param([string]$Path)

  if ([System.IO.Path]::IsPathRooted($Path)) {
    return $Path
  }

  return Join-Path $RepoRoot $Path
}

function Find-PreviewMapping {
  param(
    [string]$WindowTitle,
    [object]$Config
  )

  if ([string]::IsNullOrWhiteSpace($WindowTitle)) {
    return $null
  }

  foreach ($mapping in $Config.mappings) {
    $needle = [string]$mapping.titleContains
    if (-not [string]::IsNullOrWhiteSpace($needle) -and
        $WindowTitle.IndexOf($needle, [System.StringComparison]::OrdinalIgnoreCase) -ge 0) {
      return $mapping
    }
  }

  return $null
}
```

- [ ] **Step 4: Add Chrome launch and DevTools helpers**

Append:

```powershell
function Get-ChromeDevToolsBaseUrl {
  param([int]$Port)
  return "http://127.0.0.1:$Port"
}

function Ensure-PreviewChrome {
  param([object]$Config)

  $chromePath = [string]$Config.chromePath
  if (-not (Test-Path -LiteralPath $chromePath)) {
    throw "Chrome was not found at '$chromePath'. Update chromePath in $ResolvedConfigPath."
  }

  $profileDir = Resolve-RepoRelativePath -Path ([string]$Config.chromeProfileDir)
  if (-not (Test-Path -LiteralPath $profileDir)) {
    New-Item -ItemType Directory -Force -Path $profileDir | Out-Null
  }

  $port = [int]$Config.chromeDebugPort
  $baseUrl = Get-ChromeDevToolsBaseUrl -Port $port
  try {
    Invoke-RestMethod -Uri "$baseUrl/json/version" -Method Get -TimeoutSec 1 | Out-Null
    return
  } catch {
    $args = @(
      "--remote-debugging-address=127.0.0.1",
      "--remote-debugging-port=$port",
      "--user-data-dir=$profileDir",
      "--new-window",
      "about:blank"
    )
    Start-Process -FilePath $chromePath -ArgumentList $args | Out-Null
  }

  for ($i = 0; $i -lt 20; $i++) {
    try {
      Invoke-RestMethod -Uri "$baseUrl/json/version" -Method Get -TimeoutSec 1 | Out-Null
      return
    } catch {
      Start-Sleep -Milliseconds 250
    }
  }

  throw "Chrome DevTools did not become available at $baseUrl."
}

function Normalize-PreviewUrl {
  param([string]$Url)
  return $Url.TrimEnd("/")
}

function Set-PreviewChromeUrl {
  param(
    [string]$Url,
    [object]$Config
  )

  Ensure-PreviewChrome -Config $Config

  $port = [int]$Config.chromeDebugPort
  $baseUrl = Get-ChromeDevToolsBaseUrl -Port $port
  $normalizedTarget = Normalize-PreviewUrl -Url $Url
  $tabs = Invoke-RestMethod -Uri "$baseUrl/json/list" -Method Get -TimeoutSec 2

  $existing = $tabs | Where-Object {
    $_.type -eq "page" -and (Normalize-PreviewUrl -Url ([string]$_.url)) -eq $normalizedTarget
  } | Select-Object -First 1

  if (-not $existing) {
    $encodedUrl = [System.Uri]::EscapeDataString($Url)
    $existing = Invoke-RestMethod -Uri "$baseUrl/json/new?$encodedUrl" -Method Put -TimeoutSec 2
  }

  Invoke-RestMethod -Uri "$baseUrl/json/activate/$($existing.id)" -Method Get -TimeoutSec 2 | Out-Null
}
```

- [ ] **Step 5: Add the watcher loop**

Append:

```powershell
function Write-VerbosePreview {
  param(
    [bool]$Enabled,
    [string]$Message
  )

  if ($Enabled) {
    Write-Host "[$(Get-Date -Format HH:mm:ss)] $Message"
  }
}

$config = Ensure-PreviewConfig -Path $ResolvedConfigPath
$lastHandledTitle = $null
$lastForegroundWasWarp = $false

Write-Host "Preview watcher running. Config: $ResolvedConfigPath"

while ($true) {
  $foreground = Get-ForegroundProcessInfo
  $isWarp = $foreground -and $foreground.ProcessName -ieq "warp"

  if (-not $isWarp) {
    $lastForegroundWasWarp = $false
    if ($Once) { break }
    Start-Sleep -Milliseconds ([int]$config.pollMs)
    continue
  }

  $title = [string]$foreground.WindowTitle
  $shouldHandle = (-not $lastForegroundWasWarp) -or ($title -ne $lastHandledTitle)

  if ($shouldHandle) {
    $mapping = Find-PreviewMapping -WindowTitle $title -Config $config
    if ($mapping) {
      Write-VerbosePreview -Enabled ([bool]$VerboseLog) -Message "Warp '$title' -> $($mapping.url)"
      Set-PreviewChromeUrl -Url ([string]$mapping.url) -Config $config
      $lastHandledTitle = $title
    } else {
      Write-VerbosePreview -Enabled ([bool]$VerboseLog) -Message "No preview mapping for Warp title '$title'"
      $lastHandledTitle = $title
    }
  }

  $lastForegroundWasWarp = $true

  if ($Once) { break }
  Start-Sleep -Milliseconds ([int]$config.pollMs)
}
```

- [ ] **Step 6: Run a syntax check**

Run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -Command "$null = [scriptblock]::Create((Get-Content -Raw scripts\preview-watch.ps1)); 'syntax ok'"
```

Expected: `syntax ok`.

### Task 2: Add Convenience NPM Scripts

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Add watcher scripts to `package.json`**

Add these entries under `scripts`:

```json
"preview:watch": "powershell -NoProfile -ExecutionPolicy Bypass -File scripts/preview-watch.ps1",
"preview:watch:once": "powershell -NoProfile -ExecutionPolicy Bypass -File scripts/preview-watch.ps1 -Once -VerboseLog"
```

- [ ] **Step 2: Verify JSON parses**

Run:

```powershell
node -e "JSON.parse(require('fs').readFileSync('package.json','utf8')); console.log('package ok')"
```

Expected: `package ok`.

### Task 3: Manual Verification

**Files:**
- Runtime-generated: `.runtime/preview-watch.json`
- Runtime-generated: `.runtime/chrome-preview-profile/`

- [ ] **Step 1: Start or confirm the local preview app**

Run:

```powershell
try { (Invoke-WebRequest -Uri 'http://localhost:3000/work' -UseBasicParsing -TimeoutSec 3).StatusCode } catch { 'not running' }
```

Expected: `200`. If it prints `not running`, run `npm run dev -- --port 3000` in a separate terminal.

- [ ] **Step 2: Run one-shot watcher with Warp focused**

With the Warp tab titled `Work Illustration` active, run:

```powershell
npm run preview:watch:once
```

Expected: Chrome opens with a dedicated preview profile and activates `http://localhost:3000/work`.

- [ ] **Step 3: Run continuous watcher**

Run:

```powershell
npm run preview:watch
```

Expected: switching back to the `Work Illustration` Warp tab updates the dedicated Chrome preview tab without creating duplicate tabs.

- [ ] **Step 4: Verify unknown tabs are ignored**

Switch to a Warp tab with no mapping in `.runtime/preview-watch.json`.

Expected: the Chrome preview URL remains unchanged.

- [ ] **Step 5: Commit implementation**

Run:

```powershell
git add scripts/preview-watch.ps1 package.json package-lock.json docs/superpowers/plans/2026-05-10-warp-preview-context-switcher.md
git commit -m "feat: add warp preview context switcher"
```

