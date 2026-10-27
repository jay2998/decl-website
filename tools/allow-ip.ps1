<#
.SYNOPSIS
    Adds (or removes) a network on the private preview allowlist and rebuilds.

.DESCRIPTION
    This is the normal way to keep seeing the real site after switching
    router, VPN or mobile connection.

    The config is edited as text rather than via ConvertTo-Json so the
    explanatory comments in deploy.config.json survive.

.EXAMPLE
    Find your public address at https://api.ipify.org, then:
    .\tools\allow-ip.ps1 -Ip 203.0.113.7

.EXAMPLE
    Allow a whole subnet (useful when your ISP hands out a rotating block):
    .\tools\allow-ip.ps1 -Ip 203.0.113.0/24

.EXAMPLE
    See what is currently allowed:
    .\tools\allow-ip.ps1 -List
#>
[CmdletBinding()]
param(
    [string] $Ip,
    [string] $Remove,
    [switch] $List,
    [switch] $Live
)

$ErrorActionPreference = 'Stop'

$repoRoot = if ($PSScriptRoot) { Split-Path -Parent $PSScriptRoot } else { (Get-Location).Path }
. (Join-Path $repoRoot 'scripts\lib\Io.ps1')
$configPath = Join-Path $repoRoot 'config\deploy.config.json'

if (-not (Test-Path -LiteralPath $configPath)) { throw "Not found: $configPath" }

$text = [System.IO.File]::ReadAllText($configPath)

$blockPattern = '(?s)("allowlist"\s*:\s*\[)(.*?)(\n(\s*)\])'
$match = [regex]::Match($text, $blockPattern)
if (-not $match.Success) { throw "Could not locate the maintenance.allowlist array in $configPath" }

$entries = @(
    [regex]::Matches($match.Groups[2].Value, '"([^"]+)"') |
        ForEach-Object { $_.Groups[1].Value }
)

if ($List) {
    Write-Host ''
    Write-Host '  Currently allowlisted (these see the real site):' -ForegroundColor Cyan
    foreach ($e in $entries) { Write-Host "    $e" -ForegroundColor White }
    $enabled = [regex]::Match($text, '"enabled"\s*:\s*(true|false)').Groups[1].Value
    Write-Host ''
    Write-Host "  Maintenance gate: $(if ($enabled -eq 'true') { 'ON  (private preview)' } else { 'OFF (public)' })" -ForegroundColor Cyan
    Write-Host ''
    return
}

if (-not $Ip -and -not $Remove) {
    Write-Host '  Nothing to do. Pass -Ip <address>, -Remove <address> or -List.' -ForegroundColor Yellow
    return
}

$changed = $false

if ($Ip) {
    if ($Ip -match '/0$') { throw 'Refusing to allowlist a /0 - that would allow the entire internet.' }
    $isV4 = $Ip -match '^(\d{1,3}\.){3}\d{1,3}$'
    $isCidr = $Ip -match '^(\d{1,3}\.){3}\d{1,3}/(12|16|20|24|28)$'
    $isV6 = ($Ip -match '^[0-9A-Fa-f:]+$') -and ($Ip -match ':')
    if (-not ($isV4 -or $isCidr -or $isV6)) {
        throw "'$Ip' is not a valid IPv4 address, IPv4 CIDR, or IPv6 address."
    }
    if ($isV4) {
        foreach ($o in ($Ip -split '\.')) { if ([int]$o -gt 255) { throw "'$Ip' has an octet above 255." } }
    }

    if ($entries -contains $Ip) {
        Write-Host "  $Ip is already allowed - nothing to change." -ForegroundColor Yellow
    }
    else {
        $entries += $Ip
        $changed = $true
        Write-Host "  Added $Ip" -ForegroundColor Green
    }
}

if ($Remove) {
    if ($entries -notcontains $Remove) {
        Write-Host "  $Remove was not on the allowlist." -ForegroundColor Yellow
    }
    else {
        $entries = @($entries | Where-Object { $_ -ne $Remove })
        $changed = $true
        Write-Host "  Removed $Remove" -ForegroundColor Green
    }
}

if (-not $entries) { throw 'Refusing to empty the allowlist - that would lock you out of your own site.' }

if ($changed) {
    $indent = $match.Groups[4].Value
    if ([string]::IsNullOrWhiteSpace($indent)) { $indent = '      ' }
    $body = ($entries | ForEach-Object { "$indent`"$_`"" }) -join ",`n"
    $rebuilt = '{0}{1}{2}' -f $match.Groups[1].Value, "`n$body", $match.Groups[3].Value
    $updated = $text.Substring(0, $match.Index) + $rebuilt + $text.Substring($match.Index + $match.Length)
    Write-Utf8NoBom -Path $configPath -Content $updated
}

Write-Host ''
Write-Host '  Allowlist is now:' -ForegroundColor Cyan
foreach ($e in $entries) { Write-Host "    $e" -ForegroundColor White }
Write-Host ''
Write-Host '  Rebuilding release artifacts...' -ForegroundColor Cyan
& (Join-Path $repoRoot 'scripts\build-release.ps1') -RepoRoot $repoRoot -SkipBuild -Live:$Live
