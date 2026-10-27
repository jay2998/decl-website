# DECL — deployment guide

**Site:** https://decl.com.pk  ·  **cPanel:** https://decl.com.pk:2083
**Repo:** `C:\Projects\decl-website`

---

## 1. Read this first — the site is currently broken

`https://decl.com.pk` shows an Apache **"Index of /"** directory listing. Two
independent faults cause it:

| # | Fault | Effect |
|---|-------|--------|
| 1 | `public_html/` has no `index.html` | Apache has nothing to serve, so it lists the directory |
| 2 | The PHP endpoints were uploaded to the **root** of `public_html` instead of into `public_html/api/` | Every one of them does `require_once __DIR__ . '/../config/database.php'`, which from the root resolves to `public_html/../config/database.php` — one level **above** the document root, where it does not exist. Each endpoint is a fatal error. |

Fault 2 is why the API is dead even though the files are present in the File
Manager screenshot. The correct layout, which `backend-deploy.tar.gz` produces:

```
public_html/
├── index.html                  ← the site
├── .htaccess                   ← routing + private preview gate
├── maintenance.html
├── about/  services/  portfolio/  contact/  faq/  …
├── media/                      ← images, video, LogoDECL.png
│   └── next/                   ← the site's JS/CSS bundle
├── api/                        ← public endpoints
│   ├── config.php   contact.php   newsletter.php   testimonials.php
├── config/                     ← NOT web-readable
│   ├── .htaccess               ← denies all HTTP access
│   └── database.php            ← DB credentials
├── admin/                      ← the private admin panel
│   └── index.php
└── database/                   ← schema.sql, for phpMyAdmin import only
    └── .htaccess
```

---

## 2. Fix it — upload two files

Both archives are rooted (`./…`), so extracting them in cPanel's File Manager
writes **directly into the current folder**.

### Step 1 — build the archives (already done)

```powershell
cd C:\Projects\decl-website
.\scripts\build-release.ps1
```

This writes `frontend-deploy.tar.gz` (~13.7 MB) and `backend-deploy.tar.gz`
(~7 KB) into the repo root, plus `release-manifest.json` with their checksums.

### Step 2 — upload

1. Open **https://decl.com.pk:2083** → **File Manager** → **public_html**.
2. **Upload** `frontend-deploy.tar.gz`.
3. **Upload** `backend-deploy.tar.gz`.
4. Wait for both to finish — the frontend one is large, and cPanel's progress
   bar often stalls near 100 %.

### Step 3 — extract

Select `frontend-deploy.tar.gz` → **Extract** →
*Destination folder:* `public_html` → tick **overwrite existing files** → **Extract File**.

Repeat for `backend-deploy.tar.gz`.

> If the File Manager offers an option to extract into a subfolder, choose
> `public_html` and make sure it does **not** create `public_html/public_html/`.
> After extraction you should see `index.html` and `.htaccess` sitting directly
> in `public_html`, not inside a new folder.

### Step 4 — delete the stray root-level files

These are the misplaced copies from the old layout. They are dead code and, in
the case of `contact.php`, a live spam target. Delete all five from
`public_html/`:

```
config.php          contact.php          newsletter.php
testimonials.php    php.ini
```

Keep `.well-known/`, `cgi-bin/` and `user.ini`.

`config.php` in the root is *not* the API health check — the real one is
`public_html/api/config.php`. Delete it.

### Step 5 — database

If the renewal wiped the database:

1. cPanel → **MySQL® Databases** → create a database and a user, and grant the
   user all privileges on that database.
2. cPanel → **phpMyAdmin** → select the database → **Import** →
   `public_html/database/schema.sql`.

### Step 6 — credentials

Edit `public_html/config/database.php` (cPanel File Manager → right-click →
**Edit**) and set the four values from step 5:

```php
define('DB_HOST', getenv('DB_HOST') ?: 'localhost');
define('DB_USER', getenv('DB_USER') ?: 'decl_cpanel_user');
define('DB_PASS', getenv('DB_PASS') ?: 'the-real-password');
define('DB_NAME', getenv('DB_NAME') ?: 'cpaneluser_decl');
```

`public_html/config/.htaccess` blocks HTTP access to this file, so the
credentials are not downloadable — but confirm it survived the upload.

> **Change the admin password.** `database/schema.sql` ships a default account
> `admin` / `password`. Log in at `https://decl.com.pk/admin/`, change it, then
> remove that line from the schema file so it is not in version control.

---

## 3. Verify

| Check | Expected |
|---|---|
| `https://decl.com.pk/` from your wifi | the real site, fully styled |
| `https://decl.com.pk/` from mobile data | the maintenance page |
| `https://decl.com.pk/api/config.php` | `{"status":"ok","db":"connected",…}` |
| `https://decl.com.pk/config/database.php` | **403 Forbidden** |
| `https://decl.com.pk/maintenance.html` | the maintenance page |
| Right-click → View Source on `/` | `/media/next/…` asset paths, **no** `/_next/` |
| cPanel File Manager | `index.html`, `.htaccess`, `media/next/`, `api/`, `config/`, `admin/` |

The maintenance page returns HTTP **503** with `X-Robots-Tag: noindex`, so it
will not be indexed while the real site is hidden.

### If assets are missing (unstyled page)

Uploading a `.tar.gz` through the File Manager does not always reset
permissions. Upload **only** `tools/fixperms.php` to `public_html/`, open

```
https://decl.com.pk/fixperms.php?token=decl-fix-8f3a21c9
```

then **delete `fixperms.php`**. It needs the token to do anything, so a stray
copy is inert. It is deliberately not part of either archive — an
unauthenticated recursive `chmod` has no business on a public server.

---

## 4. The private preview gate

`public_html/.htaccess` serves the maintenance page to everyone **except** the
networks listed in `config/deploy.config.json` → `maintenance.allowlist`.
Currently:

```
127.0.0.1
::1
205.164.152.89          ← the address shown by api.ipify.org
205.164.152.0/24        ← so every device on your wifi is covered
205.164.155.0/24
```

`/24` entries are deliberate: every device behind your router shares one public
address, so a single subnet entry covers your laptop, phone and tablet at once.

### Locked out?

Open cPanel → File Manager → `public_html` → right-click `.htaccess` → **Edit**
and delete the eight `RewriteCond %{REMOTE_ADDR} !…` lines. The site opens to
everyone immediately. Then add your address properly and redeploy.

### Adding your own address

```powershell
# check what is allowed now
.\tools\allow-ip.ps1 -List

# check your current public address at https://api.ipify.org, then:
.\tools\allow-ip.ps1 -Ip 203.0.113.7
.\tools\allow-ip.ps1 -Remove 203.0.113.7
```

It edits the config, regenerates the `.htaccess`, rebuilds and repackages. Upload
the new `frontend-deploy.tar.gz` and overwrite.

### Going live

```powershell
.\scripts\build-release.ps1 -Live
```

Upload and extract `frontend-deploy.tar.gz`. The gate block is omitted entirely
— including the `X-Forwarded-For` / `CF-Connecting-IP` checks, which must not
survive into production because a spoofed header would be enough to bypass them.

---

## 5. Everyday commands

Run from the repo root.

| Task | Command |
|---|---|
| Full build + both tarballs | `.\scripts\build-release.ps1` |
| Build with the gate off (go live) | `.\scripts\build-release.ps1 -Live` |
| Repackage without rebuilding | `.\scripts\build-release.ps1 -SkipBuild` |
| Regenerate just the `.htaccess` | `.\scripts\generate-htaccess.ps1` |
| Manage allowlisted addresses | `.\tools\allow-ip.ps1 -List \|-Ip <addr> \|-Remove <addr>` |
| Local dev server | `cd frontend; npm run dev` |

`config/deploy.config.json` is the **single source of truth** for the
allowlist, the maintenance toggle, the asset directory and cache policy.
`.htaccess` is generated — never hand-edit it on the server, because the next
build overwrites it.

---

## 6. Repository layout

```
config/deploy.config.json     ← allowlist, maintenance toggle, asset paths
scripts/
  build-release.ps1           ← build → post-process → package (start here)
  post-build.ps1              ← media sync, asset relocation, .htaccess, verification
  package-deploy.ps1          ← the two .tar.gz archives + manifest
  generate-htaccess.ps1       ← .htaccess from config, standalone
  lib/HtAccess.ps1            ← the .htaccess generator
  lib/Io.ps1                  ← BOM-safe file writes
tools/
  allow-ip.ps1                ← allowlist management
  make-logo-assets.ps1        ← derives the logo variants from the master
  fixperms.php                ← one-time server permission repair
frontend/                     ← Next.js 14 static export (Pages Router)
  pages/  components/  styles/  public/
  out/                        ← build output (gitignored)
backend/                      ← plain PHP endpoints + admin
  api/  config/  admin/
database/schema.sql           ← tables and seed data
media/                        ← canonical image and video assets
mobile/                       ← Flutter/Dart Android app (see mobile/README.md)
build-website.bat             ← double-click build (calls npm run build:deploy)
```

`media/` is the single source for images and video; `post-build.ps1` copies it
into the export. Do not hand-edit files inside `frontend/out/` — it is
regenerated on every build.

### Logo assets

`media/LogoDECL.png` is the master artwork and is never edited or optimised in
place. Everything the UI uses is derived from it:

```powershell
.\tools\make-logo-assets.ps1
```

| File | Size | Used by |
|---|---|---|
| `media/LogoDECL.png` | 1268×1280 | the master — keep this as the only original |
| `media/LogoDECL-mark.png` | 256×256 | navbar, hero, footer, maintenance page |
| `media/favicon.png` | 64×64 | browser tab |
| `mobile/assets/images/logo.png` | 192×192 | the Flutter app bar |
| `mobile/assets/images/icon-512.png` | 512×512 | launcher icon source |

The master is a 3D render on an **opaque near-white background with no alpha
channel**, so the script crops the margin and applies a circular alpha mask.
That transparency is what lets the mark sit on the dark navbar, the dark footer
and the white maintenance card without a white box showing around it. Re-run the
script after replacing the master; never point the UI at the master directly,
or every placement needs its own background treatment.

---

## 7. Troubleshooting

**Still "Index of /" after extracting**
`index.html` is not in `public_html`. Re-check that extraction targeted
`public_html` and did not create a nested folder.

**Maintenance page shows for you too**
Your public address is not on the allowlist. Open `https://api.ipify.org` on
the affected device and add it with `tools/allow-ip.ps1 -Ip`.
The gate trusts `REMOTE_ADDR` only. Only if the host genuinely sits behind
Cloudflare or a load balancer should `maintenance.trustProxyHeaders` be set to
`true` in `config/deploy.config.json` and rebuilt, which adds
`CF-Connecting-IP` and `X-Forwarded-For` checks — leave it `false` otherwise,
because those checks let a forged `X-Forwarded-For` header walk straight past
the gate.

**Everything shows the maintenance page, including assets**
`Options -Indexes` or `DirectoryIndex` was rejected by the host, which returns
500 rather than ignoring them. Delete those two lines from `.htaccess` on the
server; nothing else depends on them.

**`500 Internal Server Error` right after extracting**
Almost always a UTF-8 BOM on `.htaccess`. Re-extract the archive — the build
writes it BOM-free specifically to avoid this.

**Blocked visitors get `500` instead of the maintenance page**
The gate fired (503) but the `ErrorDocument` subrequest that serves
`maintenance.html` was itself re-processed by the rewrite rules — the HTTPS
redirect or the gate's own rules — and Apache aborts a subrequest that
redirects again, falling back to a bare 500. Allowlisted addresses never hit
this, so it only shows up for the people the gate is meant to block. The
generated `.htaccess` now short-circuits that subrequest first
(`REDIRECT_STATUS` + `[END]`), so nothing can rewrite it. Rebuild and
re-extract; if it still happens, cPanel > Error Logs names the exact cause.

**`/api/config.php` returns 500 with a database error**
`public_html/config/database.php` still has the XAMPP defaults. See step 6.

**`/config/database.php` is downloadable**
`public_html/config/.htaccess` is missing from the upload. Re-extract
`backend-deploy.tar.gz`.

**Styles load but the page is unstyled, or JS is dead**
The asset bundle is missing. Confirm `public_html/media/next/static/css/` and
`…/chunks/` both exist. `post-build.ps1` fails the build if they are not, so a
missing bundle can no longer be packaged by accident.
