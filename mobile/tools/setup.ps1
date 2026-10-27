<#
.SYNOPSIS
    Generates the android/ project and builds the release APK.

.DESCRIPTION
    The Dart source in lib/ is hand written, but the android/ folder is not:
    its Gradle files, plugin versions and SDK levels are coupled to whichever
    Flutter SDK is installed. Rather than committing a version-locked copy that
    would rot, this script has `flutter create` generate a throwaway project
    and lifts the android/ folder out of it. The result always matches the
    installed toolchain.

.EXAMPLE
    .\tools\setup.ps1
    Generate android/, fetch packages, run tests, build the APK.

.EXAMPLE
    .\tools\setup.ps1 -DebugBuild
    Same, but produce a debug APK.
#>
[CmdletBinding()]
param(
    # Named -DebugBuild rather than -Debug because -Debug is a reserved
    # PowerShell common parameter.
    [switch] $DebugBuild,
    [switch] $SkipTests
)

$ErrorActionPreference = 'Stop'

$mobileRoot = Split-Path -Parent $PSScriptRoot
$repoRoot = Split-Path -Parent $mobileRoot

function Write-Step {
    param([string] $Message, [string] $Colour = 'Green')
    Write-Host "  $Message" -ForegroundColor $Colour
}

# --- 0. toolchain ------------------------------------------------------------
$flutter = Get-Command flutter -ErrorAction SilentlyContinue
if (-not $flutter) {
    $javaPath = try { (Get-Command java -ErrorAction Stop).Source } catch { 'not found on PATH' }
    Write-Host ''
    Write-Host 'Flutter is not installed.' -ForegroundColor Red
    Write-Host ''
    Write-Host '  1. Download the stable SDK from' -ForegroundColor White
    Write-Host '     https://docs.flutter.dev/get-started/install/windows' -ForegroundColor Gray
    Write-Host '     and unpack it somewhere permanent, e.g. C:\src\flutter' -ForegroundColor White
    Write-Host '  2. Add C:\src\flutter\bin to your PATH.' -ForegroundColor White
    Write-Host '  3. Install the Android SDK: Android Studio -> SDK Manager ->' -ForegroundColor White
    Write-Host '     check "Android SDK Platform 35", "Android SDK Build-Tools",' -ForegroundColor White
    Write-Host '     "Android SDK Command-line Tools" and "Android Emulator".' -ForegroundColor White
    Write-Host '     Then accept the licences:' -ForegroundColor White
    Write-Host '       flutter doctor --android-licenses' -ForegroundColor Cyan
    Write-Host '  4. Re-run: .\tools\setup.ps1' -ForegroundColor White
    Write-Host ''
    Write-Host "  A JDK is also required. This machine already has one:" -ForegroundColor White
    Write-Host "    $javaPath" -ForegroundColor Gray
    Write-Host ''
    exit 1
}

Write-Host ''
Write-Host '== Flutter environment ==' -ForegroundColor Cyan
& flutter --version
if ($LASTEXITCODE -ne 0) { throw 'flutter --version failed.' }

# --- 1. android/ scaffolding -------------------------------------------------
$androidDir = Join-Path $mobileRoot 'android'
if (Test-Path -LiteralPath $androidDir) {
    Write-Step 'android/ already present, leaving it alone'
}
else {
    Write-Step 'generating android/ from the installed SDK' 'Yellow'
    $scratch = Join-Path ([System.IO.Path]::GetTempPath()) ("decl_scaffold_" + [guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $scratch -Force | Out-Null
    try {
        Push-Location $scratch
        try {
            & flutter create --platforms=android --org pk.decl --project-name decl_mobile .
        }
        finally { Pop-Location }

        $generated = Join-Path $scratch 'android'
        if (-not (Test-Path -LiteralPath $generated)) {
            throw "flutter create did not produce an android/ folder in $scratch"
        }

        Copy-Item -Recurse -Path $generated -Destination $androidDir
        Write-Step 'android/ created'
    }
    finally {
        Remove-Item -Recurse -Force $scratch -ErrorAction SilentlyContinue
    }
}

# The scaffolding defaults to "decl_mobile". Align it with the app identity.
$manifest = Join-Path $androidDir 'app\src\main\AndroidManifest.xml'
if (Test-Path -LiteralPath $manifest) {
    $text = [System.IO.File]::ReadAllText($manifest)
    $updated = $text.Replace('android:label="decl_mobile"', 'android:label="DECL"')
    if ($updated -ne $text) {
        [System.IO.File]::WriteAllText($manifest, $updated)
        Write-Step 'app label set to "DECL"'
    }
}

# --- 2. dependencies ---------------------------------------------------------
Write-Host ''
Write-Host '== Packages ==' -ForegroundColor Cyan
Push-Location $mobileRoot
try {
    & flutter pub get
    if ($LASTEXITCODE -ne 0) { throw 'flutter pub get failed.' }

    # --- 3. tests -----------------------------------------------------------
    if (-not $SkipTests) {
        Write-Host ''
        Write-Host '== Tests ==' -ForegroundColor Cyan
        & flutter analyze
        if ($LASTEXITCODE -ne 0) { throw 'flutter analyze reported problems.' }

        & flutter test
        if ($LASTEXITCODE -ne 0) { throw 'flutter test failed.' }
    }

    # --- 4. build -----------------------------------------------------------
    Write-Host ''
    Write-Host '== Build ==' -ForegroundColor Cyan
    if ($DebugBuild) {
        & flutter build apk --debug
    }
    else {
        & flutter build apk --release
    }
    if ($LASTEXITCODE -ne 0) { throw 'APK build failed.' }
}
finally { Pop-Location }

$apkName = if ($DebugBuild) { 'app-debug.apk' } else { 'app-release.apk' }
$apk = Join-Path $mobileRoot "build\app\outputs\flutter-apk\$apkName"
Write-Host ''
if (Test-Path -LiteralPath $apk) {
    $sizeMb = [math]::Round((Get-Item -LiteralPath $apk).Length / 1MB, 2)
    Write-Host "  APK built: $apk  ($sizeMb MB)" -ForegroundColor Green
    Write-Host "  Upload to the Play Console, or copy it straight to a phone." -ForegroundColor Gray
}
else {
    Write-Host '  Build finished but the APK was not where expected. Check build\app\outputs.' -ForegroundColor Yellow
}

# Signing note: a release APK built this way is signed with the debug key,
# which is fine for direct installs but not for the Play Store.
Write-Host ''
Write-Host '  NOTE: this APK uses the debug signing key.' -ForegroundColor Yellow
Write-Host '  Direct installs are fine. For the Play Store, create a keystore and run:' -ForegroundColor Yellow
Write-Host '    flutter build appbundle --release --obfuscate --split-debug-info=build/symbols' -ForegroundColor Gray
Write-Host '  with a signing config in android/app/build.gradle first.' -ForegroundColor Gray

