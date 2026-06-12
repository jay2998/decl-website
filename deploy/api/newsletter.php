<?php
require_once __DIR__ . '/../config/database.php';
corsHeaders();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$email = trim($_POST['email'] ?? '');

if (!$email || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Valid email is required']);
    exit;
}

$db = getDB();
$stmt = $db->prepare("INSERT IGNORE INTO subscribers (email) VALUES (?)");
$stmt->bind_param("s", $email);

if ($stmt->execute()) {
    echo json_encode(['ok' => true, 'message' => 'Subscribed successfully']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to subscribe']);
}
