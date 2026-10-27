<#
.SYNOPSIS
    Writes the deployment .htaccess from config/deploy.config.json.

.DESCRIPTION
    Used by post-build.ps1, but also runnable on its own after editing the
    config when you only need the .htaccess refreshed.

.EXAMPLE
    .\scripts\generate-htaccess.ps1
    Writes frontend/out/.htaccess and .htaccess.maintenance.

.EXAMPLE
    .\scripts\generate-htaccess.ps1 -Live
    Writes a version with the private preview gate switched off.
#>
[CmdletBinding()]
param(
    [string] $RepoRoot,
    [switch] $Live,
    [switch] $Quiet
)

$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'lib\HtAccess.ps1')

if (-not $RepoRoot) { $RepoRoot = Split-Path -Parent $PSScriptRoot }

$config = Get-DeployConfig -RepoRoot $RepoRoot
$content = New-HtAccessContent -Config $config -ForceLive:$Live

$targets = @(
    (Join-Path $RepoRoot 'frontend\out\.htaccess'),
    (Join-Path $RepoRoot '.htaccess.maintenance')
)

foreach ($t in $targets) {
    $dir = Split-Path -Parent $t
    if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
    [System.IO.File]::WriteAllText($t, $content)
    if (-not $Quiet) { Write-Host "  .htaccess written -> $t" -ForegroundColor Green }
}

if (-not $Quiet) {
    $mode = if ($Live -or -not $config.maintenance.enabled) { 'PUBLIC (gate off)' } else { 'PRIVATE PREVIEW (gate on)' }
    Write-Host "  mode: $mode" -ForegroundColor Cyan
}
