<#
.SYNOPSIS
    Builds the two cPanel upload artifacts.

.DESCRIPTION
    Produces exactly two files at the repository root:

      frontend-deploy.tar.gz  extract into public_html/  (the whole site)
      backend-deploy.tar.gz   extract into public_html/  (api/, config/, admin/, database/)

    Both archives are rooted ("./" prefix) so extracting them in cPanel's File
    Manager writes straight into the current folder instead of creating a
    nested directory.

    By default frontend-deploy.tar.gz carries .htaccess, so extracting it also
    repairs stale rules on the server. Pass -SkipHtaccess when the server
    already has the correct .htaccess (e.g. it was uploaded once by hand) and
    the archive must not overwrite it.

.EXAMPLE
    .\scripts\package-deploy.ps1
#>
[CmdletBinding()]
param(
    [string] $RepoRoot,
    [switch] $SkipFrontend,
    [switch] $SkipHtaccess
)

$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'lib\Io.ps1')

if (-not $RepoRoot) { $RepoRoot = Split-Path -Parent $PSScriptRoot }

$configPath = Join-Path $RepoRoot 'config\deploy.config.json'
if (-not (Test-Path -LiteralPath $configPath)) { throw "Not found: $configPath" }
$config = Get-Content -LiteralPath $configPath -Raw | ConvertFrom-Json

$outDir = Join-Path $RepoRoot 'frontend\out'
$backendDir = Join-Path $RepoRoot 'backend'
$schemaPath = Join-Path $RepoRoot 'database\schema.sql'
$stageRoot = Join-Path $RepoRoot '.release'
$stageBackend = Join-Path $stageRoot 'backend'
$stageFrontend = Join-Path $stageRoot 'frontend'

function Write-Step {
    param([string] $Message, [string] $Colour = 'Green')
    Write-Host "  $Message" -ForegroundColor $Colour
}

function Get-ArchiveSha256 {
    # Windows PowerShell launched from an npm script can inherit a PSModulePath
    # that hides Microsoft.PowerShell.Utility, leaving Get-FileHash unresolvable
    # and the manifest half-written. Fall back to .NET so packaging always ends
    # with a complete, verifiable manifest.
    param([string] $Path)

    if (Get-Command Get-FileHash -ErrorAction SilentlyContinue) {
        return (Get-FileHash -LiteralPath $Path -Algorithm SHA256).Hash
    }

    $sha = [System.Security.Cryptography.SHA256]::Create()
    $stream = $null
    try {
        $stream = [System.IO.File]::OpenRead($Path)
        return ([BitConverter]::ToString($sha.ComputeHash($stream))).Replace('-', '')
    }
    finally {
        if ($stream) { $stream.Dispose() }
        $sha.Dispose()
    }
}

# Files that must never be published, whatever else happens.
$forbidden = @('fixperms.php', 'delete_next.php', 'diagnose.php', 'cleanup.php', 'extract.php', '.env')

function Assert-NoForbiddenFiles {
    param([string] $Root, [string] $Label)
    $hits = Get-ChildItem -LiteralPath $Root -Recurse -File -Force |
        Where-Object { $forbidden -contains $_.Name }
    if ($hits) {
        $names = ($hits | ForEach-Object { $_.FullName.Substring($Root.Length) }) -join ', '
        throw "$Label contains files that must not be published: $names"
    }
}

if (Test-Path -LiteralPath $stageRoot) { Remove-Item -Recurse -Force $stageRoot }
New-Item -ItemType Directory -Path $stageBackend -Force | Out-Null

# ---------------------------------------------------------------------- backend
Write-Host ''
Write-Host 'Packaging backend' -ForegroundColor Cyan

foreach ($dir in @('api', 'config', 'admin')) {
    $src = Join-Path $backendDir $dir
    if (-not (Test-Path -LiteralPath $src)) { throw "Missing backend source: $src" }
    Copy-Item -Recurse -Path $src -Destination $stageBackend
    Write-Step "$dir/ staged"
}

# Drop the .env example - it documents variable names and has no business on a server.
$envExample = Join-Path $stageBackend '.env.example'
if (Test-Path -LiteralPath $envExample) {
    Remove-Item -LiteralPath $envExample -Force
    Write-Step '.env.example removed'
}

# The schema ships so the database can be re-imported from phpMyAdmin, but it
# must not be readable over HTTP.
$stageDb = Join-Path $stageBackend 'database'
New-Item -ItemType Directory -Path $stageDb -Force | Out-Null
if (Test-Path -LiteralPath $schemaPath) {
    Copy-Item -LiteralPath $schemaPath -Destination $stageDb
    Write-Step 'database/schema.sql staged'
}
@"
# Documentation only - never served.
<IfModule mod_authz_core.c>
  Require all denied
</IfModule>
<IfModule !mod_authz_core.c>
  Order deny,allow
  Deny from all
</IfModule>
"@ | ForEach-Object { Write-Utf8NoBom -Path (Join-Path $stageDb '.htaccess') -Content $_ }

# The config directory must not be readable over HTTP.
$stageConfigHtaccess = Join-Path $stageBackend 'config\.htaccess'
if (-not (Test-Path -LiteralPath $stageConfigHtaccess)) {
    throw 'backend/config/.htaccess is required - it blocks public access to database.php.'
}
Assert-NoForbiddenFiles -Root $stageBackend -Label 'backend stage'

$backendArchive = Join-Path $RepoRoot 'backend-deploy.tar.gz'
if (Test-Path -LiteralPath $backendArchive) { Remove-Item -Force $backendArchive }
& tar -czf $backendArchive -C $stageBackend .
if ($LASTEXITCODE -ne 0) { throw "tar failed for backend (exit $LASTEXITCODE)" }
Write-Step "backend-deploy.tar.gz  ($([math]::Round((Get-Item $backendArchive).Length / 1KB, 1)) KB)" 'Cyan'

# --------------------------------------------------------------------- frontend
if ($SkipFrontend) {
    Write-Step 'frontend packaging skipped' 'Yellow'
}
else {
    Write-Host ''
    Write-Host 'Packaging frontend' -ForegroundColor Cyan

    if (-not (Test-Path -LiteralPath $outDir)) {
        throw "Export directory not found: $outDir - run 'npm run build:deploy' first."
    }

    $indexFile = $config.site.indexFile
    if (-not (Test-Path -LiteralPath (Join-Path $outDir $indexFile))) {
        throw "Export is missing $indexFile - the build did not complete. Refusing to package."
    }
    if (-not (Test-Path -LiteralPath (Join-Path $outDir '.htaccess'))) {
        throw 'Export is missing .htaccess - run scripts/post-build.ps1 so the site can be gated.'
    }

    # Refuse to ship an export whose asset bundle went missing. Without these
    # files the site still "works" but renders completely unstyled, which is
    # easy to miss and hard to diagnose from the browser.
    $assetRoot = Join-Path $outDir ($config.assets.targetDir.Trim('/') -replace '/', '\')
    $css = @(Get-ChildItem -LiteralPath $assetRoot -Recurse -File -Filter '*.css' -ErrorAction SilentlyContinue)
    $js = @(Get-ChildItem -LiteralPath $assetRoot -Recurse -File -Filter '*.js' -ErrorAction SilentlyContinue)
    if (-not $css -or -not $js) {
        throw "Export has no JavaScript/CSS bundle under $($config.assets.targetDir)/ (css=$($css.Count) js=$($js.Count)). Run a full build: .\scripts\build-release.ps1"
    }
    Write-Step "asset bundle present ($($css.Count) css, $($js.Count) js)"

    # Enumerate with -Force so dotfiles such as .htaccess are carried over.
    New-Item -ItemType Directory -Path $stageFrontend -Force | Out-Null
    Get-ChildItem -LiteralPath $outDir -Force | ForEach-Object {
        Copy-Item -LiteralPath $_.FullName -Destination $stageFrontend -Recurse -Force
    }

    # The server is expected to keep its own copy - leave it untouched on extract.
    if ($SkipHtaccess) {
        $stagedHtaccess = Join-Path $stageFrontend '.htaccess'
        if (Test-Path -LiteralPath $stagedHtaccess) {
            Remove-Item -LiteralPath $stagedHtaccess -Force
            Write-Step '.htaccess excluded from the archive' 'Yellow'
        }
    }

    Assert-NoForbiddenFiles -Root $stageFrontend -Label 'frontend stage'

    $frontendArchive = Join-Path $RepoRoot 'frontend-deploy.tar.gz'
    if (Test-Path -LiteralPath $frontendArchive) { Remove-Item -Force $frontendArchive }
    & tar -czf $frontendArchive -C $stageFrontend .
    if ($LASTEXITCODE -ne 0) { throw "tar failed for frontend (exit $LASTEXITCODE)" }
    Write-Step "frontend-deploy.tar.gz  ($([math]::Round((Get-Item $frontendArchive).Length / 1MB, 2)) MB)" 'Cyan'
}

# ---------------------------------------------------------------------- manifest
$manifest = [ordered]@{
    builtAt = (Get-Date).ToString('o')
    host = 'decl.com.pk'
    documentRoot = 'public_html'
    extractHere = $true
    archives = @()
}
foreach ($a in @($backendArchive, $(if (-not $SkipFrontend) { $frontendArchive }))) {
    if ($a -and (Test-Path -LiteralPath $a)) {
        $manifest.archives += [ordered]@{
            file = Split-Path -Leaf $a
            bytes = (Get-Item -LiteralPath $a).Length
            sha256 = Get-ArchiveSha256 -Path $a
        }
    }
}
$manifest | ConvertTo-Json -Depth 5 | ForEach-Object { Write-Utf8NoBom -Path (Join-Path $RepoRoot 'release-manifest.json') -Content $_ }

Write-Host ''
Write-Host '  Release artifacts are in the repository root:' -ForegroundColor Cyan
Write-Host '    backend-deploy.tar.gz   -> extract into public_html/' -ForegroundColor White
Write-Host '    frontend-deploy.tar.gz  -> extract into public_html/' -ForegroundColor White
Write-Host '    release-manifest.json   -> checksums for verifying the upload' -ForegroundColor Gray
Write-Host ''
Write-Host '  Upload both through cPanel File Manager at https://decl.com.pk:2083' -ForegroundColor Gray
Write-Host '  then Extract each one with "overwrite existing files" enabled.' -ForegroundColor Gray
