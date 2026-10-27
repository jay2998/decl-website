# DECL Android app

Flutter/Dart app for [decl.com.pk](https://decl.com.pk) — Developex Engineering
& Construction (Pvt) Ltd. Lives in its own folder so the website and the app
can be built and released independently.

## Build the APK

```powershell
cd C:\Projects\decl-website\mobile
.\tools\setup.ps1
```

That script generates the `android/` project, fetches packages, runs the
analyzer and the tests, and produces:

```
build/app/outputs/flutter-apk/app-release.apk
```

Add `-DebugBuild` for a debug build.

### One-time toolchain setup

`android/` is generated, not committed, because its Gradle and plugin versions
are coupled to the installed Flutter SDK. Install once:

1. **Flutter SDK** — stable channel from
   <https://docs.flutter.dev/get-started/install/windows>, e.g. to `C:\src\flutter`.
   Add `C:\src\flutter\bin` to `PATH`.
2. **Android SDK** — install Android Studio, then in *SDK Manager* tick
   **Android SDK Platform**, **Android SDK Build-Tools**,
   **Android SDK Command-line Tools** and **Android Emulator**.
3. **Licences** — accept them:
   ```powershell
   flutter doctor --android-licenses
   ```
4. **JDK** — required. This machine already has Temurin JDK 17 at
   `C:\Program Files\Eclipse Adoptium\jdk-17.0.0.18.8-hotspot`.

Check it all with `flutter doctor`.

## Layout

```
mobile/
├── lib/
│   ├── main.dart                    app entry, system UI style
│   ├── core/
│   │   ├── constants.dart           company facts, offices, brand palette
│   │   ├── theme.dart               Material theme, spacing, page padding
│   │   ├── api_client.dart          contact form transport
│   │   └── launcher.dart            tel / mailto / wa.me helper
│   ├── data/
│   │   ├── models.dart              Service, Certification, Pillar…
│   │   └── site_content.dart        the catalogue, transcribed from the site
│   ├── features/
│   │   ├── shell/                   bottom nav, navigation drawer, WhatsApp FAB
│   │   ├── faq/                     the FAQ screen, transcribed from /faq
│   │   ├── legal/                   privacy + terms
│   │   └── home/  services/  about/  contact/
│   └── widgets/                     icons, cards, section header, reveal
├── assets/images/logo.png           bundled so the logo works offline
├── test/app_test.dart
└── tools/
    ├── setup.ps1                    generate android/ and build the APK
    └── make-launcher-icons.ps1      DECL logo into every mipmap density
```

## How it relates to the website

The app is **native Flutter, not a WebView wrapper**, so it renders identically
regardless of the site's private preview gate and needs no network for the
catalogue.

Content is duplicated from the website on purpose. Wording lives in
`lib/data/site_content.dart`; company facts, offices and social links live in
`lib/core/constants.dart`. The source of truth for both is the Next.js site in
`../frontend/pages/` and `../frontend/components/` — if you change copy or an
address there, change it in the app too. The app carries no project or award
claims, because the site deliberately makes none.

### The one dynamic part

The contact form posts to the real endpoint:

```
POST https://decl.com.pk/api/contact.php
Content-Type: application/x-www-form-urlencoded
```

The field names match what `backend/api/contact.php` reads from `$_POST`:
`name`, `email`, `phone`, `subject`, `message`, plus the `_gotcha` honeypot.

> **While the site is behind its maintenance gate**, that path returns the HTML
> maintenance page with HTTP 503 instead of JSON. `ApiClient` detects this and
> shows a plain-language message telling the user to call or WhatsApp instead of
> throwing a parse error. That is deliberate — you probably do not want the
> public accepting enquiries before a relaunch anyway.
>
> If you do want the app's form to work publicly while the site is gated, add
> `/api/contact.php` to `bypassPaths` in `../config/deploy.config.json` and
> redeploy.

## App icon

`tools/make-launcher-icons.ps1` draws `assets/images/logo.png` into every
mipmap density on a white plate with a 12% margin, so the launcher, the app
switcher and the Play listing all show the real DECL mark rather than the
Flutter placeholder. The margin matters: launchers mask the square into a
circle, and without it the mask shaves the rim of the badge.

It also removes `mipmap-anydpi-v26`, which would otherwise override these PNGs
with the scaffold's adaptive placeholder on Android 8+.

Run it **after** `setup.ps1` has generated `android/`, then build again:

```powershell
powershell -ExecutionPolicy Bypass -File tools\make-launcher-icons.ps1
.\tools\setup.ps1
```

It uses System.Drawing, so it needs Windows PowerShell 5.1 rather than
PowerShell 7, which ships without the imaging assemblies. Pass `-CircleRound`
to clip `ic_launcher_round.png` to a true circle — without it the launcher
masks the square to roughly the same shape.

## Releasing to Google Play

`setup.ps1` produces a release APK signed with the **debug key**, which is fine
for sideloading onto devices but rejected by the Play Store. For a real release:

1. `keytool -genkey -v -keystore ~/upload-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias upload`
2. Add the `key.properties` file and `signingConfigs` block to
   `android/app/build.gradle` (see the Flutter deployment docs).
3. `flutter build appbundle --release --obfuscate --split-debug-info=build/symbols`
4. Upload the `.aab` from `build/app/outputs/bundle/release/`.

Keep `key.properties` and the keystore out of version control — losing either
means you can never update the listing again.
