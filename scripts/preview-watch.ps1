param(
  [string]$ConfigPath = ".runtime\preview-watch.json",
  [switch]$Once,
  [switch]$VerboseLog,
  [switch]$NoRun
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
    $config = New-DefaultConfig
    $config | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath $Path -Encoding UTF8
    Write-Host "Created starter preview config at $Path"
  }

  return Get-Content -LiteralPath $Path -Raw | ConvertFrom-Json
}

if (-not ("PreviewWatchUser32" -as [type])) {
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
}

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

  Invoke-RestMethod -Uri "$baseUrl/json/activate/$($existing.id)" -Method Put -TimeoutSec 2 | Out-Null
}

function Write-VerbosePreview {
  param(
    [bool]$Enabled,
    [string]$Message
  )

  if ($Enabled) {
    Write-Host "[$(Get-Date -Format HH:mm:ss)] $Message"
  }
}

function Restore-ForegroundIfRequested {
  param(
    [object]$Config,
    [IntPtr]$Handle
  )

  $focusMode = [string]$Config.defaultFocusMode
  if ($focusMode -eq "keep-warp" -and $Handle -ne [IntPtr]::Zero) {
    [void][PreviewWatchUser32]::SetForegroundWindow($Handle)
  }
}

if ($NoRun) {
  return
}

$config = Ensure-PreviewConfig -Path $ResolvedConfigPath
$lastHandledTitle = $null
$lastForegroundWasWarp = $false
$pollMs = [Math]::Max(100, [int]$config.pollMs)

Write-Host "Preview watcher running. Config: $ResolvedConfigPath"

while ($true) {
  $foreground = Get-ForegroundProcessInfo
  $isWarp = $foreground -and $foreground.ProcessName -ieq "warp"

  if (-not $isWarp) {
    $lastForegroundWasWarp = $false
    if ($Once) { break }
    Start-Sleep -Milliseconds $pollMs
    continue
  }

  $title = [string]$foreground.WindowTitle
  $shouldHandle = (-not $lastForegroundWasWarp) -or ($title -ne $lastHandledTitle)

  if ($shouldHandle) {
    $mapping = Find-PreviewMapping -WindowTitle $title -Config $config
    if ($mapping) {
      Write-VerbosePreview -Enabled ([bool]$VerboseLog) -Message "Warp '$title' -> $($mapping.url)"
      Set-PreviewChromeUrl -Url ([string]$mapping.url) -Config $config
      Restore-ForegroundIfRequested -Config $config -Handle $foreground.Handle
      $lastHandledTitle = $title
    } else {
      Write-VerbosePreview -Enabled ([bool]$VerboseLog) -Message "No preview mapping for Warp title '$title'"
      $lastHandledTitle = $title
    }
  }

  $lastForegroundWasWarp = $true

  if ($Once) { break }
  Start-Sleep -Milliseconds $pollMs
}
