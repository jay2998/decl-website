# Requires System.Drawing (Windows PowerShell).
# Derives UI-ready logo assets from the master artwork.
param(
    [string] $Source = 'C:\Projects\decl-website\media\LogoDECL.png',
    [string] $OutDir = 'C:\Projects\decl-website\media'
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile($Source)
$w = $src.Width
$h = $src.Height
Write-Host "source: $w x $h  ($([math]::Round((Get-Item $Source).Length/1KB,1)) KB)"

# --- locate the artwork ------------------------------------------------------
# The background is near-white (the master has no alpha channel), so treat
# anything with luminance below this as content.
$minX = $w; $maxX = -1; $minY = $h; $maxY = -1
for ($y = 0; $y -lt $h; $y++) {
    for ($x = 0; $x -lt $w; $x++) {
        $c = $src.GetPixel($x, $y)
        $lum = 0.299 * $c.R + 0.587 * $c.G + 0.114 * $c.B
        if ($lum -lt 240) {
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}
Write-Host "artwork bbox: x $minX..$maxX  y $minY..$maxY"

# Square crop centred on the artwork so nothing is clipped and the aspect
# ratio matches wherever it is laid out in a square box.
$side = [math]::Max($maxX - $minX + 1, $maxY - $minY + 1)
$cx = [int](($minX + $maxX) / 2)
$cy = [int](($minY + $maxY) / 2)
$cropX = [int]($cx - $side / 2)
$cropY = [int]($cy - $side / 2)
$cropX = [math]::Max(0, [math]::Min($cropX, $w - $side))
$cropY = [math]::Max(0, [math]::Min($cropY, $h - $side))
Write-Host "square crop : $side x $side at ($cropX,$cropY)"

# --- render a cropped, circular-alpha copy -----------------------------------
function New-Mark {
    param([int] $Size, [string] $Path, [int] $Feather = 2, [double] $InsetScale = 1.0)

    $bmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.Clear([System.Drawing.Color]::Transparent)
    $g.InterpolationMode = 'HighQualityBicubic'
    $g.PixelOffsetMode = 'HighQuality'
    $g.SmoothingMode = 'AntiAlias'
    $g.DrawImage($src, (New-Object System.Drawing.Rectangle(0, 0, $Size, $Size)), $cropX, $cropY, $side, $side, 'Pixel')

    # Alpha-mask everything outside the badge circle so the artwork composites
    # cleanly on the dark navbar and footer instead of showing a white square.
    $r = ($Size / 2) * $InsetScale
    $cxS = $Size / 2.0
    $cyS = $Size / 2.0
    $lock = $bmp.LockBits((New-Object System.Drawing.Rectangle(0, 0, $Size, $Size)), 'ReadWrite', [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    try {
        $bytes = New-Object byte[] ($lock.Stride * $Size)
        [System.Runtime.InteropServices.Marshal]::Copy($lock.Scan0, $bytes, 0, $bytes.Length)
        for ($y = 0; $y -lt $Size; $y++) {
            $rowOff = $y * $lock.Stride
            for ($x = 0; $x -lt $Size; $x++) {
                $i = $rowOff + $x * 4
                $a = $bytes[$i + 3]
                $dx = $x + 0.5 - $cxS
                $dy = $y + 0.5 - $cyS
                $d = [math]::Sqrt($dx * $dx + $dy * $dy)
                if ($d -ge $r) {
                    # 1px antialiased edge between the last opaque ring and the rim
                    $edge = $r + $Feather
                    $k = if ($d -ge $edge) { 0 } else { [int](255 * (($edge - $d) / $Feather)) }
                    $newA = [int](($a * $k) / 255)
                    $bytes[$i + 3] = [byte]$newA
                }
            }
        }
        [System.Runtime.InteropServices.Marshal]::Copy($bytes, 0, $lock.Scan0, $bytes.Length)
    }
    finally { $bmp.UnlockBits($lock) }

    $g.Dispose()
    $bmp.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    $kb = [math]::Round((Get-Item $Path).Length / 1KB, 1)
    Write-Host ("  wrote {0,-26} {1,5}x{1,-5} {2,7} KB" -f (Split-Path -Leaf $Path), $Size, $kb)
}

Write-Host ''
Write-Host 'derived assets:'
# Web UI. The largest display is 132px (maintenance page) and 100px (hero), so
# 256px is roughly 2x coverage without shipping a needlessly heavy PNG.
New-Mark -Size 256 -Path (Join-Path $OutDir 'LogoDECL-mark.png')
# Favicon, inset so the badge is not flush to the tab edge.
New-Mark -Size 64 -Path (Join-Path $OutDir 'favicon.png') -InsetScale 0.94
# In-app logo for the Flutter build, displayed at 30px.
New-Mark -Size 192 -Path 'C:\Projects\decl-website\mobile\assets\images\logo.png'
# Launcher icon source, referenced by mobile/README.md. Kept out of the
# asset bundle so it does not bloat the APK.
New-Mark -Size 512 -Path 'C:\Projects\decl-website\mobile\assets\images\icon-512.png' -InsetScale 0.96

$src.Dispose()
Write-Host ''
Write-Host 'done'
