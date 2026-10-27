<?php
require_once __DIR__ . '/../config/database.php';
corsHeaders();

// This endpoint is listed in maintenance.bypassPaths, so it stays reachable
// while the private-preview gate is closed. That makes it the one page a
// visitor can always load, which is how allowlist problems get diagnosed
// (rotating IP, VPN, IPv6 vs IPv4, proxy in front).
//
// Nothing returned here is secret: it is either the caller's own address or a
// public capability report. Credentials and driver errors are never exposed.
$dbStatus = 'failed';
try {
    $db = getDB();
    $test = $db->query("SELECT 1 AS ok");
    $dbStatus = $test ? 'connected' : 'query-failed';
} catch (Throwable $e) {
    $dbStatus = 'not-configured';
}

header('Content-Type: application/json; charset=utf-8');
echo json_encode([
    'status'      => 'ok',
    'db'          => $dbStatus,
    'php_version' => phpversion(),
    'site_email'  => SITE_EMAIL,
    'your_ip'     => $_SERVER['REMOTE_ADDR'] ?? 'unknown',
    'via_proxy'   => !empty($_SERVER['HTTP_CF_CONNECTING_IP']),
    'ipv6'        => (strpos((string)($_SERVER['REMOTE_ADDR'] ?? ''), ':') !== false),
]);
