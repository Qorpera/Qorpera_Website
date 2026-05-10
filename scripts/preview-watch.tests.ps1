Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$scriptPath = Join-Path $PSScriptRoot "preview-watch.ps1"
if (-not (Test-Path -LiteralPath $scriptPath)) {
  throw "Expected watcher script at $scriptPath"
}

. $scriptPath -NoRun

$config = [pscustomobject]@{
  mappings = @(
    [pscustomobject]@{
      titleContains = "Work Illustration"
      url = "http://localhost:3000/work"
    },
    [pscustomobject]@{
      titleContains = "Atlas"
      url = "http://localhost:3001/atlas"
    }
  )
}

$workMatch = Find-PreviewMapping -WindowTitle "Work Illustration - Warp" -Config $config
if (-not $workMatch -or $workMatch.url -ne "http://localhost:3000/work") {
  throw "Expected Work Illustration title to map to /work"
}

$caseInsensitiveMatch = Find-PreviewMapping -WindowTitle "atlas kernel integration" -Config $config
if (-not $caseInsensitiveMatch -or $caseInsensitiveMatch.url -ne "http://localhost:3001/atlas") {
  throw "Expected title matching to be case-insensitive"
}

$missingMatch = Find-PreviewMapping -WindowTitle "Unmapped Tab" -Config $config
if ($missingMatch) {
  throw "Expected unmapped title to return null"
}

$normalized = Normalize-PreviewUrl -Url "http://localhost:3000/work/"
if ($normalized -ne "http://localhost:3000/work") {
  throw "Expected URL normalization to trim trailing slash"
}

Write-Host "preview-watch tests passed"
