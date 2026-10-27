<?php
/*
 * Database configuration for DECL website
 * 
 * LOCAL DEVELOPMENT (XAMPP):
 *   Host: localhost
 *   User: root
 *   Pass: (empty)
 *   DB:   decl_website
 * 
 * PRODUCTION (cPanel):
 *   In cPanel open MySQL Databases and create one, e.g. "decl_website".
 *   cPanel then generates a user and a password for it. Put BOTH the
 *   username and password into the three defines below, exactly as cPanel
 *   shows them, including any prefix like "decluser_".
 *
 *   The database name and username are almost always identical in cPanel.
 *   Host is normally "localhost".
 *
 *   Verify with: https://decl.com.pk/api/config.php  ->  "db":"connected"
 */

define('DB_HOST', getenv('DB_HOST') ?: 'localhost');
define('DB_USER', getenv('DB_USER') ?: 'desp26_Naxq6GMVwf7w');
define('DB_PASS', getenv('DB_PASS') ?: 'tjS_AnG?H7oUp4m!');
define('DB_NAME', getenv('DB_NAME') ?: 'desp26_decl_website');

define('SITE_EMAIL', 'declpk@gmail.com');
define('SITE_NAME', 'DECL - Developex Engineering & Construction');

function getDB() {
    static $conn = null;
    if ($conn === null) {
        // Suppress the driver's own warning: it prints the database username
        // to the page. The detail goes to the error log for the site owner.
        mysqli_report(MYSQLI_REPORT_OFF);
        $conn = @new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
        if ($conn->connect_errno) {
            error_log(sprintf(
                'DECL DB connect failed [%d]: %s (host=%s db=%s user=%s)',
                $conn->connect_errno,
                $conn->connect_error,
                DB_HOST,
                DB_NAME,
                DB_USER
            ));
            $conn = null;
            http_response_code(500);
            echo json_encode([
                'error'  => 'Database unavailable',
                'detail' => 'Check cPanel > MySQL Databases, then the DB_USER / DB_PASS / DB_NAME values in backend/config/database.php. See the error log for the exact driver message.',
            ]);
            exit;
        }
        $conn->set_charset('utf8mb4');
    }
    return $conn;
}

function corsHeaders() {
    header('Content-Type: application/json; charset=utf-8');
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}
