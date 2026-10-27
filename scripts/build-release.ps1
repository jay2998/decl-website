<#
.SYNOPSIS
    One command that produces the deployable tarballs.

.DESCRIPTION
    Runs the Next.js static export, post-processes it, and packages both
    upload artifacts. This is the only command needed to produce an upload.

.EXAMPLE
    .\scripts\build-release.ps1
    Private preview: everyone but your network sees the maintenance page.

.EXAMPLE
    .\scripts\build-release.ps1 -Live
    Public site, maintenance gate removed.

.EXAMPLE
    .\scripts\build-release.ps1 -SkipBuild
    Re-package after editing config/deploy.config.json only.

.EXAMPLE
    .\scripts\build-release.ps1 -SkipHtaccess
    Build and package without .htaccess - use when the server already has it.
#>
[CmdletBinding()]
param(
    [string] $RepoRoot,
    [switch] $Live,
    [switch] $SkipBuild,
    [switch] $SkipHtaccess
)

$ErrorActionPreference = 'Stop'

if (-not $RepoRoot) { $RepoRoot = Split-Path -Parent $PSScriptRoot }
$frontendDir = Join-Path $RepoRoot 'frontend'

if (-not $SkipBuild) {
    Write-Host ''
    Write-Host '== Building static export ==' -ForegroundColor Cyan

    if (-not (Test-Path -LiteralPath (Join-Path $frontendDir 'node_modules'))) {
        Write-Host '  node_modules missing, installing...' -ForegroundColor Yellow
        Push-Location $frontendDir
        try { & npm install --no-audit --no-fund } finally { Pop-Location }
        if ($LASTEXITCODE -ne 0) { throw 'npm install failed.' }
    }

    Push-Location $frontendDir
    try {
        & npm run build
        if ($LASTEXITCODE -ne 0) { throw 'next build failed.' }
    }
    finally { Pop-Location }
}
else {
    Write-Host ''
    Write-Host '== Skipping build, reusing frontend/out ==' -ForegroundColor Yellow
}

Write-Host ''
Write-Host '== Post-processing export ==' -ForegroundColor Cyan
$postBuild = Join-Path $PSScriptRoot 'post-build.ps1'
if ($Live) { & $postBuild -RepoRoot $RepoRoot -Live } else { & $postBuild -RepoRoot $RepoRoot }

Write-Host ''
Write-Host '== Packaging ==' -ForegroundColor Cyan
$package = Join-Path $PSScriptRoot 'package-deploy.ps1'
& $package -RepoRoot $RepoRoot -SkipHtaccess:$SkipHtaccess
