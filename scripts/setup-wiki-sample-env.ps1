param(
  [string]$SourceEnv = $env:QORPERA_APP_ENV,
  [string]$GoogleRedirectUri = $env:GOOGLE_REDIRECT_URI_OVERRIDE
)

$ErrorActionPreference = "Stop"

if (-not $SourceEnv) {
  $SourceEnv = Join-Path $HOME "Qorpera\Qorpera\Qorpera_Work\.env"
}

if (-not $GoogleRedirectUri) {
  $GoogleRedirectUri = "https://qorpera.com/api/wiki-sample/callback"
}

$targets = @("production", "preview")

if (-not (Test-Path -LiteralPath $SourceEnv)) {
  Write-Error "Source env not found: ${SourceEnv}. Set QORPERA_APP_ENV or pass -SourceEnv."
}

if (-not (Get-Command vercel -ErrorAction SilentlyContinue)) {
  Write-Error "vercel CLI not found. Install with: npm i -g vercel"
}

function Read-EnvValue {
  param([Parameter(Mandatory = $true)][string]$Name)

  $line = Get-Content -LiteralPath $SourceEnv |
    Where-Object { $_ -match "^$([regex]::Escape($Name))=" } |
    Select-Object -First 1

  if (-not $line) {
    return ""
  }

  $value = $line.Substring($line.IndexOf("=") + 1)
  return $value.Trim().Trim('"').Trim("'")
}

function Mask-Secret {
  param([string]$Value)

  if ($Value.Length -lt 12) {
    return "***"
  }

  return "$($Value.Substring(0, 6))...$($Value.Substring($Value.Length - 4))"
}

$values = [ordered]@{
  GOOGLE_CLIENT_ID = Read-EnvValue "GOOGLE_CLIENT_ID"
  GOOGLE_CLIENT_SECRET = Read-EnvValue "GOOGLE_CLIENT_SECRET"
  GOOGLE_REDIRECT_URI = $GoogleRedirectUri
  ENCRYPTION_KEY = Read-EnvValue "ENCRYPTION_KEY"
}
$values.APP_SECRET = $values.ENCRYPTION_KEY

$missing = @("GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "ENCRYPTION_KEY") |
  Where-Object { -not $values[$_] }

if ($missing.Count -gt 0) {
  Write-Error "Missing keys in ${SourceEnv}: $($missing -join ', ')"
}

Write-Host "Source : $SourceEnv"
Write-Host "Target : Vercel env ($($targets -join ', '))"
Write-Host ""
Write-Host "Will set these on the current Vercel project:"
Write-Host ""
Write-Host "  GOOGLE_CLIENT_ID     = $(Mask-Secret $values.GOOGLE_CLIENT_ID)"
Write-Host "  GOOGLE_CLIENT_SECRET = $(Mask-Secret $values.GOOGLE_CLIENT_SECRET)"
Write-Host "  GOOGLE_REDIRECT_URI  = $($values.GOOGLE_REDIRECT_URI)"
Write-Host "  ENCRYPTION_KEY       = $(Mask-Secret $values.ENCRYPTION_KEY)"
Write-Host "  APP_SECRET           = $(Mask-Secret $values.APP_SECRET) (same as ENCRYPTION_KEY)"
Write-Host ""

$confirm = Read-Host "Continue? [y/N]"
if ($confirm -notmatch "^[Yy]$") {
  Write-Host "Aborted."
  exit 0
}

function Push-VercelEnv {
  param(
    [Parameter(Mandatory = $true)][string]$Name,
    [Parameter(Mandatory = $true)][string]$Value
  )

  foreach ($target in $targets) {
    vercel env rm $Name $target --yes *> $null
    if ($LASTEXITCODE -ne 0) {
      $global:LASTEXITCODE = 0
    }

    $Value | vercel env add $Name $target *> $null
    if ($LASTEXITCODE -ne 0) {
      throw "Failed to add $Name to $target."
    }

    Write-Host "  $Name -> $target"
  }
}

Write-Host ""
Write-Host "Pushing to Vercel..."
foreach ($entry in $values.GetEnumerator()) {
  Push-VercelEnv $entry.Key $entry.Value
}

Write-Host ""
Write-Host "Env vars set. Redeploy to pick them up:"
Write-Host "  vercel --prod --force --yes"
