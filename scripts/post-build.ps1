<#
.SYNOPSIS
    Post-processing for the Next.js static export.

.DESCRIPTION
    Runs after `next build` and prepares frontend/out/ for cPanel:
      1. copies media/ into the export
      2. relocates _next/ to media/next/ and rewrites every reference
      3. makes sure maintenance.html is present
      4. generates .htaccess from config/deploy.config.json
      5. strips helper scripts that must never be publicly reachable

.EXAMPLE
    .\scripts\post-build.ps1

.EXAMPLE
    .\scripts\post-build.ps1 -Live
    Emit a .htaccess with the private preview gate switched off.
#>
[CmdletBinding()]
param(
    [string] $RepoRoot,
    [switch] $Live
)

$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'lib\HtAccess.ps1')

if (-not $RepoRoot) { $RepoRoot = Split-Path -Parent $PSScriptRoot }
$repoRoot = $RepoRoot
$config = Get-DeployConfig -RepoRoot $repoRoot

$outDir = Join-Path $repoRoot 'frontend\out'
$mediaSource = Join-Path $repoRoot 'media'
$mediaDest = Join-Path $outDir 'media'
$publicSource = Join-Path $repoRoot 'frontend\public'

if (-not (Test-Path -LiteralPath $outDir)) {
    throw "Export directory not found: $outDir - run 'next build' first."
}

$step = 0
$total = 6
function Step {
    param([string] $Message, [string] $Colour = 'Green')
    $script:step++
    $padded = "{0}/{1}".Replace('{0}', $script:step).Replace('{1}', $total)
    Write-Host "  [$padded] $Message" -ForegroundColor $Colour
}

# --- 1. relocate _next/ -> media/next/ ---------------------------------------
# This MUST run before the media/ sync. The sync only adds or overwrites
# individual media files, so an existing media/next/ survives it.
$sourceDirName = $config.assets.sourceDir
$targetDir = $config.assets.targetDir.Trim('/')
$oldNext = Join-Path $outDir $sourceDirName
$nextInMedia = Join-Path $outDir ($targetDir -replace '/', '\')

if (Test-Path -LiteralPath $oldNext) {
    if (Test-Path -LiteralPath $nextInMedia) { Remove-Item -Recurse -Force $nextInMedia }
    New-Item -ItemType Directory -Path $nextInMedia -Force | Out-Null
    Copy-Item -Recurse -Path (Join-Path $oldNext '*') -Destination $nextInMedia
    Remove-Item -Recurse -Force $oldNext

    $search = "/$sourceDirName/"
    $replacement = "/$targetDir/"
    $patched = 0
    Get-ChildItem -LiteralPath $outDir -Recurse -File -Include '*.html', '*.js', '*.css', '*.map' | ForEach-Object {
        $text = [System.IO.File]::ReadAllText($_.FullName)
        if ($text.Contains($search)) {
            [System.IO.File]::WriteAllText($_.FullName, $text.Replace($search, $replacement))
            $script:patched++
        }
    }
    Step "$sourceDirName/ relocated to $targetDir/, references rewritten in $patched file(s)"
}
elseif (Test-Path -LiteralPath $nextInMedia) {
    Step "$targetDir/ already present from a previous build, left as is"
}
else {
    throw "Neither $sourceDirName/ nor $targetDir/ exists in the export. Run a full 'next build' (build-release.ps1 without -SkipBuild) - the JavaScript and CSS bundle is missing and the site would render unstyled."
}

# --- 2. media ----------------------------------------------------------------
# Per-file copy rather than delete-and-recreate, so media/next/ is untouched.
if (Test-Path -LiteralPath $mediaSource) {
    New-Item -ItemType Directory -Path $mediaDest -Force | Out-Null
    $copied = 0
    Get-ChildItem -LiteralPath $mediaSource -File -Force |
        Where-Object { $_.Extension -notin @('.exe', '.msi') } |
        ForEach-Object {
        Copy-Item -LiteralPath $_.FullName -Destination $mediaDest -Force
        $script:copied++
    }
    # Sub-folders must be mirrored too (media/animations/ holds the sixteen
    # service clips). The relocated bundle folder is skipped: step 1 built it
    # inside the export and it has no counterpart under media/.
    $skipDir = Split-Path -Leaf $targetDir
    Get-ChildItem -LiteralPath $mediaSource -Directory -Force |
        Where-Object { $_.Name -ne $skipDir } |
        ForEach-Object {
            $subDest = Join-Path $mediaDest $_.Name
            New-Item -ItemType Directory -Path $subDest -Force | Out-Null
            Copy-Item -Recurse -Force -Path (Join-Path $_.FullName '*') -Destination $subDest
            $script:copied += @(Get-ChildItem -LiteralPath $subDest -Recurse -File).Count
        }
    Step "media/ synced ($copied files, sub-folders included)"
}
else {
    Step "WARNING: media/ not found at $mediaSource" 'Yellow'
}

# --- 3. maintenance.html -----------------------------------------------------
$maintenanceSrc = Join-Path $publicSource 'maintenance.html'
$maintenanceDst = Join-Path $outDir 'maintenance.html'
if (-not (Test-Path -LiteralPath $maintenanceDst) -and (Test-Path -LiteralPath $maintenanceSrc)) {
    Copy-Item -LiteralPath $maintenanceSrc -Destination $maintenanceDst
    Step 'maintenance.html copied from frontend/public/'
}
elseif (Test-Path -LiteralPath $maintenanceDst) {
    Step 'maintenance.html present'
}
else {
    Step 'WARNING: maintenance.html missing - visitors cannot be gated' 'Yellow'
}

# --- 4. .htaccess -----------------------------------------------------------
$htaccessContent = New-HtAccessContent -Config $config -ForceLive:$Live
$htaccessPath = Join-Path $outDir '.htaccess'
[System.IO.File]::WriteAllText($htaccessPath, $htaccessContent)
[System.IO.File]::WriteAllText((Join-Path $repoRoot '.htaccess.maintenance'), $htaccessContent)

$mode = if ($Live -or -not $config.maintenance.enabled) { 'PUBLIC' } else { 'PRIVATE PREVIEW' }
Step ".htaccess generated ($mode)"

# --- 5. strip dangerous helpers ---------------------------------------------
# These exist to debug the server from the browser and would be reachable by
# anyone on the internet. They must never be part of a public export.
$dangerous = @('fixperms.php', 'delete_next.php', 'diagnose.php', 'cleanup.php', 'extract.php')
$removed = 0
Get-ChildItem -LiteralPath $outDir -Recurse -File | ForEach-Object {
    if ($dangerous -contains $_.Name) {
        Remove-Item -LiteralPath $_.FullName -Force
        $script:removed++
    }
}
if ($removed -gt 0) {
    Step "removed $removed helper script(s) that must not be web-reachable" 'Yellow'
}
else {
    Step 'no stray helper scripts in the export'
}

# --- 6. verify the export is actually deployable ----------------------------
# A silently missing asset bundle produces a site that loads with no styling and
# no JavaScript, which is far harder to spot than a build failure.
$assetRoot = Join-Path $outDir ($targetDir -replace '/', '\')
$cssCount = @(Get-ChildItem -LiteralPath $assetRoot -Recurse -File -Filter '*.css' -ErrorAction SilentlyContinue).Count
$jsCount = @(Get-ChildItem -LiteralPath $assetRoot -Recurse -File -Filter '*.js' -ErrorAction SilentlyContinue).Count
$indexHtml = Join-Path $outDir $config.site.indexFile

$problems = @()
if (-not (Test-Path -LiteralPath $indexHtml)) { $problems += "missing $($config.site.indexFile)" }
if (-not (Test-Path -LiteralPath (Join-Path $outDir 'maintenance.html'))) { $problems += 'missing maintenance.html' }
if (-not (Test-Path -LiteralPath (Join-Path $outDir '.htaccess'))) { $problems += 'missing .htaccess' }
if ($cssCount -eq 0) { $problems += "no stylesheet found under $targetDir/" }
if ($jsCount -eq 0) { $problems += "no script found under $targetDir/" }

if ($problems.Count -gt 0) {
    throw ("Export verification failed:`n  - " + ($problems -join "`n  - ") + "`nRefusing to report success.")
}

# The home page must actually point at the relocated assets.
$homeHtml = [System.IO.File]::ReadAllText($indexHtml)
if ($homeHtml.Contains("/$sourceDirName/")) {
    throw "The home page still references /$sourceDirName/ but assets now live in /$targetDir/. Stale references would 404."
}
if (-not $homeHtml.Contains("/$targetDir/")) {
    throw "The home page does not reference /$targetDir/ at all. The build output looks wrong."
}

Step "verified: 1 page, $cssCount stylesheet(s), $jsCount script(s) under $targetDir/"

Write-Host ''
Write-Host '  Export ready.' -ForegroundColor Cyan
if ($mode -eq 'PRIVATE PREVIEW') {
    Write-Host '  Visitors outside the allowlist will see maintenance.html.' -ForegroundColor Green
}
else {
    Write-Host '  The site is PUBLIC - no maintenance gate.' -ForegroundColor Green
}
Write-Host "  Upload the contents of $outDir to public_html/" -ForegroundColor Gray
