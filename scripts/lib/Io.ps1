<#
.SYNOPSIS
    Small cross-version helpers shared by the build scripts.
#>

Set-StrictMode -Version Latest

function Write-Utf8NoBom {
    <#
    .SYNOPSIS
        Writes UTF-8 without a byte order mark.

    .DESCRIPTION
        Apache refuses to parse a .htaccess that starts with a UTF-8 BOM
        ("Invalid command"), and Set-Content -Encoding utf8 adds one on Windows
        PowerShell 5.1 while -Encoding utf8NoBOM does not exist there. This
        works identically on 5.1 and 7+.

        [System.IO.File]::WriteAllText already defaults to BOM-less UTF-8, so it
        is used for text and this wrapper exists only so every write in the
        build goes through one obvious call.
    #>
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)] [string] $Path,
        [Parameter(Mandatory)] [AllowEmptyString()] [string] $Content
    )

    $dir = Split-Path -Parent $Path
    if ($dir -and -not (Test-Path -LiteralPath $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
    [System.IO.File]::WriteAllText($Path, $Content)
}

function Get-RepoRoot {
    <#
    .SYNOPSIS
        Resolves the repository root from a script's location.
    #>
    [CmdletBinding()]
    param(
        [string] $ScriptRoot
    )
    if ($ScriptRoot) { return (Split-Path -Parent $ScriptRoot) }
    return (Get-Location).Path
}
