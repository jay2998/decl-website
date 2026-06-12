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
 *   Update with cPanel MySQL credentials:
 *     Host: localhost (or your cPanel MySQL hostname)
 *     User: your_cpanel_username_decl
 *     Pass: your_cpanel_password
 *     DB:   your_cpanel_username_decl
 */

define('DB_HOST', getenv('DB_HOST') ?: 'localhost');
define('DB_USER', getenv('DB_USER') ?: 'root');
define('DB_PASS', getenv('DB_PASS') ?: '');
define('DB_NAME', getenv('DB_NAME') ?: 'decl_website');

define('SITE_EMAIL', 'declpk@gmail.com');
define('SITE_NAME', 'DECL - Developex Engineering & Construction');

function getDB() {
    static $conn = null;
    if ($conn === null) {
        $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
        if ($conn->connect_error) {
            http_response_code(500);
            echo json_encode(['error' => 'Database connection failed']);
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
