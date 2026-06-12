# DECL Website — Build & Prepare for Deployment
# Run this from the frontend/ directory

Write-Host "=== DECL Website Build ===" -ForegroundColor Cyan

# 1. Build the static site
Write-Host "`n[1/3] Building Next.js static export..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed!" -ForegroundColor Red
    exit 1
}

# 2. Copy media folder into out/
Write-Host "[2/3] Copying media/ into out/media/..." -ForegroundColor Yellow
if (Test-Path "../media") {
    if (Test-Path "./out/media") {
        Remove-Item -Recurse -Force "./out/media"
    }
    Copy-Item -Recurse -Path "../media" -Destination "./out/media"
    Write-Host "  ✓ media/ copied" -ForegroundColor Green
} else {
    Write-Host "  ⚠ media/ not found at ../media" -ForegroundColor Red
}

# 3. Summary
Write-Host "[3/3] Done!" -ForegroundColor Yellow
$outSize = (Get-ChildItem -Recurse "./out" | Measure-Object -Property Length -Sum).Sum / 1MB
Write-Host "`n=== Deploy Ready ===" -ForegroundColor Cyan
Write-Host "Output folder: ./out/ ($([math]::Round($outSize, 1)) MB)"
Write-Host ""
Write-Host "Upload the ENTIRE contents of ./out/ to your server's public_html/" -ForegroundColor White
Write-Host "  (including the _next/ folder and media/ folder)" -ForegroundColor White
Write-Host ""
Write-Host "Using FTP: Upload ./out/* to public_html/" -ForegroundColor Yellow
Write-Host "Using cPanel File Manager: Open public_html/ then upload all files from ./out/" -ForegroundColor Yellow
Write-Host ""
Write-Host "IMPORTANT: Make sure _next/ folder uploads completely." -ForegroundColor Red
Write-Host "If File Manager hides folders starting with '_', use FTP instead." -ForegroundColor Red
