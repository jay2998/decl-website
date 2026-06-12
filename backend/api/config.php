<?php
require_once __DIR__ . '/../config/database.php';
corsHeaders();

$db = getDB();
$test = $db->query("SELECT 1 AS ok");

echo json_encode([
    'status' => 'ok',
    'db' => $test ? 'connected' : 'failed',
    'php_version' => phpversion(),
    'site_email' => SITE_EMAIL,
]);
