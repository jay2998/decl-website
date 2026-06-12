<?php
require_once __DIR__ . '/../config/database.php';
corsHeaders();

$db = getDB();
$result = $db->query("SELECT name, role, organization, location, quote, avatar, rating FROM testimonials WHERE is_active = 1 ORDER BY sort_order ASC, id ASC");

$testimonials = [];
while ($row = $result->fetch_assoc()) {
    $row['rating'] = (int)$row['rating'];
    $testimonials[] = $row;
}

echo json_encode(['ok' => true, 'testimonials' => $testimonials]);
