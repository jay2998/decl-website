# DECL Website — cPanel Deployment Guide

Developex Engineering & Construction (Pvt) Ltd

---

## 1. Build the Static Frontend

```bash
cd frontend
npm install
npm run build
```

The static export will be generated in `frontend/out/`.

## 2. Upload to cPanel (public_html)

### Via cPanel File Manager
1. Log in to your cPanel dashboard
2. Open **File Manager**
3. Navigate to `public_html` (or `public_html/decl` for subfolder)
4. Upload contents of `frontend/out/`:
   - Select all files from `frontend/out/`
   - Upload via drag-and-drop or the **Upload** button
5. Navigate to `public_html/api/`
6. Upload all files from `backend/`:
   - Upload `api/contact.php`
   - Upload `api/newsletter.php`
   - Upload `api/testimonials.php`
   - Upload `api/config.php`
   - Upload `config/database.php` (then set permissions to `644`)
   - Upload `.htaccess`

### Via FTP (recommended for larger sites)
Use FileZilla or any FTP client:
```
Host:     yourdomain.com
Username: your_cpanel_username
Password: your_cpanel_password
Port:     21
```

- Upload `frontend/out/*` → `public_html/`
- Upload `backend/*` → `public_html/api/`

## 3. Set Up MySQL Database

1. In cPanel, open **MySQL Databases**
2. Create a new database: `youruser_decl`
3. Create a database user with a strong password
4. Add the user to the database with **ALL PRIVILEGES**
5. Open **phpMyAdmin**
6. Select your database
7. Click **Import**, choose `database/schema.sql`, and **Go**

## 4. Update Backend Configuration

Edit `public_html/api/config/database.php`:

```php
define('DB_HOST', 'localhost');
define('DB_USER', 'your_cpanel_username_decl');
define('DB_PASS', 'your_mysql_password');
define('DB_NAME', 'your_cpanel_username_decl');
```

## 5. Update Frontend Contact Form

If your domain is different from `decl.com.pk`, update the form action URLs in:

- `public_html/contact/index.html` — find the `<script>` at the bottom, update the `fetch` URL:
  ```javascript
  fetch('/api/contact.php', ...)
  fetch('/api/newsletter.php', ...)
  ```

## 6. Verify Everything

Visit: `https://yourdomain.com/`

Test:
- All pages load correctly
- Navigation between pages works
- Contact form submits successfully
- Newsletter signup works
- Images load from Pexels CDN
- Mobile responsive layout
- WhatsApp float button links to +92 337 7486486

## 7. Admin Panel

URL: `https://yourdomain.com/api/admin/index.php`

Default credentials:
- Username: `admin`
- Password: `password`

**Change the password immediately!**

---

## Troubleshooting

### 404 errors on page refresh
This is expected for a static export. All internal navigation works via client-side routing. Direct URL access to subpages (e.g., `/about`) will fail. To fix, add this `.htaccess` in `public_html/`:

```
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)\.html$ $1 [L]
RewriteRule ^(.*)/$ $1/index.html [L]
```

### Forms not sending
- Check that PHP `mail()` function is enabled on your server
- Or use SMTP via PHP Mailer
- Check MySQL credentials in `database.php`

### Images not loading
- All images are hotlinked from Pexels CDN
- If Pexels blocks hotlinking, download images locally and update paths

### 500 Internal Server Error
- Check PHP error logs in cPanel → **Error Log**
- Verify MySQL credentials
- Verify `database.php` has correct file permissions (644)
