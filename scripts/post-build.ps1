$outDir = Join-Path $PSScriptRoot "..\frontend\out"
$mediaSource = Join-Path $PSScriptRoot "..\media"
$mediaDest = Join-Path $outDir "media"
$publicSource = Join-Path $PSScriptRoot "..\frontend\public"
$htaccessPath = Join-Path $outDir ".htaccess"

# 1. Copy media folder
if (Test-Path $mediaSource) {
    if (Test-Path $mediaDest) { Remove-Item -Recurse -Force $mediaDest }
    Copy-Item -Recurse -Path $mediaSource -Destination $mediaDest
    Write-Host "  [1/3] media/ copied" -ForegroundColor Green
} else {
    Write-Host "  [1/3] WARNING: media/ not found at $mediaSource" -ForegroundColor Yellow
}

# 2. Move _next/ into media/next/ and patch references
$oldNext = Join-Path $outDir "_next"
$nextInMedia = Join-Path $mediaDest "next"
if (Test-Path $oldNext) {
    if (Test-Path $nextInMedia) { Remove-Item -Recurse -Force $nextInMedia }
    New-Item -ItemType Directory -Path $nextInMedia -Force | Out-Null
    Copy-Item -Recurse -Path "$oldNext\*" -Destination $nextInMedia
    Remove-Item -Recurse -Force $oldNext
    Write-Host "  [2/3] _next/ moved to media/next/" -ForegroundColor Green

    # Patch all references from _next to media/next
    Get-ChildItem -Path $outDir -Include "*.html","*.js","*.css","*.map" -Recurse | ForEach-Object {
        $content = [System.IO.File]::ReadAllText($_.FullName)
        if ($content -match '/_next/') {
            $newContent = $content -replace '/_next/', '/media/next/'
            [System.IO.File]::WriteAllText($_.FullName, $newContent)
        }
    }
    Write-Host "  [2/3] References patched" -ForegroundColor Green
} else {
    Write-Host "  [2/3] WARNING: _next/ not found" -ForegroundColor Yellow
}

# 3. Copy maintenance.html (from public/ in case Next.js didn't copy it)
$maintenanceSrc = Join-Path $publicSource "maintenance.html"
$maintenanceDst = Join-Path $outDir "maintenance.html"
if ((Test-Path $maintenanceSrc) -and -not (Test-Path $maintenanceDst)) {
    Copy-Item -Path $maintenanceSrc -Destination $maintenanceDst
    Write-Host "  [3/4] maintenance.html copied" -ForegroundColor Green
} elseif (Test-Path $maintenanceDst) {
    Write-Host "  [3/4] maintenance.html already present" -ForegroundColor Green
} else {
    Write-Host "  [3/4] WARNING: maintenance.html not found in public/" -ForegroundColor Yellow
}

# 4. Create .htaccess
$htaccess = @'
RewriteEngine On

# ===== MAINTENANCE MODE =====
# Comment out lines 7-14 to go live again.
# Add more RewriteCond lines (one per IP) to whitelist additional IPs.
RewriteCond %{REMOTE_ADDR} !^202\.163\.123\.125$
RewriteCond %{REQUEST_URI} !^/api/config\.php
RewriteCond %{REQUEST_URI} !\.(css|js|png|jpg|jpeg|gif|ico|svg|webp|woff2?|mp4|pdf)$ [NC]
RewriteCond %{REQUEST_URI} !^/maintenance\.html
RewriteRule ^(.*)$ /maintenance.html [L]
ErrorDocument 503 /maintenance.html
<FilesMatch "maintenance\.html$">
  Header set Retry-After "3600"
</FilesMatch>
# ============================

# Redirect old _next/ requests to media/next/
RewriteRule ^_next/(.*)$ /media/next/$1 [R=301,L]
RewriteRule ^next-assets/(.*)$ /media/next/$1 [R=301,L]
RewriteRule ^app/(.*)$ /media/next/$1 [R=301,L]

RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)/$ $1/index.html [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^([^.]+)$ $1/index.html [L]
<FilesMatch "^\.">
  Require all denied
</FilesMatch>
<FilesMatch "\.(css|js|png|jpg|jpeg|gif|ico|svg|webp|woff2?|mp4|pdf)$">
  Require all granted
  Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json image/svg+xml
</IfModule>
'@
[System.IO.File]::WriteAllText($htaccessPath, $htaccess)
Write-Host "  [4/4] .htaccess created" -ForegroundColor Green

Write-Host ""
Write-Host "  Build ready! Upload ENTIRE contents of frontend/out/ to public_html/" -ForegroundColor Cyan
Write-Host "  Assets now in media/next/ (media/ is known to work)" -ForegroundColor Green
