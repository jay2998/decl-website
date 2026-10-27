<#
.SYNOPSIS
    Generates the Android launcher icons from the DECL logo mark.

.DESCRIPTION
    The Flutter scaffold ships Google's placeholder icon. This replaces every
    mipmap density with the real logo so the launcher, the app switcher and the
    Play listing all show the DECL mark rather than a generic teal square.

    The logo is a transparent circular badge on no background (see
    ../../tools/make-logo-assets.ps1), so it is composited onto white here:
    a launcher icon with transparent corners reads as a dark smudge on a
    wallpaper, and Android masks the square into a circle regardless.

    Uses System.Drawing, so run it with Windows PowerShell 5.1 rather than
    PowerShell 7, which ships without the imaging assemblies.

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File tools\make-launcher-icons.ps1
#>
[CmdletBinding()]
param(
    # Squash the mark into a circle for ic_launcher_round.png. Without it the
    # round variant is the same square artwork, which launchers mask anyway.
    [switch] $CircleRound
)

$ErrorActionPreference = 'Stop'

$mobileRoot = Split-Path -Parent $PSScriptRoot
$logoPath = Join-Path $mobileRoot 'assets\images\logo.png'
$resRoot = Join-Path $mobileRoot 'android\app\src\main\res'

if (-not (Test-Path -LiteralPath $logoPath)) { throw "Logo not found: $logoPath" }
if (-not (Test-Path -LiteralPath $resRoot)) { throw "android/ has not been generated yet. Run tools\setup.ps1 first." }

Add-Type -AssemblyName System.Drawing

# Density -> edge length in px. The standard launcher set.
$densities = [ordered]@{
    'mipmap-mdpi'    = 48
    'mipmap-hdpi'    = 72
    'mipmap-xhdpi'   = 96
    'mipmap-xxhdpi'  = 144
    'mipmap-xxxhdpi' = 192
}

$src = [System.Drawing.Image]::FromFile($logoPath)
$written = @()

try {
    foreach ($entry in $densities.GetEnumerator()) {
        $dir = Join-Path $resRoot $entry.Key
        New-Item -ItemType Directory -Force -Path $dir | Out-Null
        $size = [int]$entry.Value
        # 12% margin keeps the badge clear of the launcher's mask, which crops
        # the corners and can shave the rim of the circle.
        $margin = [int]($size * 0.12)
        $inner = $size - 2 * $margin
        $box = New-Object System.Drawing.Rectangle $margin, $margin, $inner, $inner

        foreach ($name in @('ic_launcher.png', 'ic_launcher_round.png')) {
            $bmp = New-Object System.Drawing.Bitmap $size, $size
            $g = [System.Drawing.Graphics]::FromImage($bmp)
            try {
                $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
                $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

                if ($name -eq 'ic_launcher_round.png' -and $CircleRound) {
                    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
                    $path.AddEllipse(0, 0, $size, $size)
                    $g.SetClip($path)
                }

                # White backing plate: the mark is transparent, and transparent
                # corners on a launcher icon read as a dark smudge.
                $g.FillRectangle([System.Drawing.Brushes]::White, 0, 0, $size, $size)
                $g.DrawImage($src, $box)

                $bmp.Save((Join-Path $dir $name), [System.Drawing.Imaging.ImageFormat]::Png)
            }
            finally {
                $g.Dispose()
                $bmp.Dispose()
            }
            $written += "$($entry.Key)\$name ($size px)"
        }
    }
}
finally {
    $src.Dispose()
}

# The scaffold also generates mipmap-anydpi-v26/ic_launcher.xml, an adaptive
# icon that points at a foreground/background pair. Left in place it overrides
# these PNGs on Android 8+, so the app would still show the placeholder. Drop
# it: the masked PNG above is correct on every version, and a hand-tuned
# adaptive pair is not worth a dependency here.
$anydpi = Join-Path $resRoot 'mipmap-anydpi-v26'
if (Test-Path -LiteralPath $anydpi) {
    Remove-Item -Recurse -Force -LiteralPath $anydpi
    Write-Host '  removed mipmap-anydpi-v26 so the generated PNGs are used' -ForegroundColor Yellow
}

Write-Host ''
Write-Host "  $($written.Count) launcher icons written:" -ForegroundColor Green
$written | ForEach-Object { Write-Host "    $_" -ForegroundColor Gray }
