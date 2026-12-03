<?php
require_once __DIR__ . '/../config/database.php';
corsHeaders();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$name    = trim($_POST['name'] ?? '');
$email   = trim($_POST['email'] ?? '');
$phone   = trim($_POST['phone'] ?? '');
$subject = trim($_POST['subject'] ?? '');
$message = trim($_POST['message'] ?? '');

if (!$name || !$email || !$message) {
    http_response_code(400);
    echo json_encode(['error' => 'Name, email, and message are required']);
    exit;
}

// Honeypot check
if (!empty($_POST['_gotcha'])) {
    http_response_code(200);
    echo json_encode(['ok' => true, 'honeypot' => true]);
    exit;
}

$subjectLabel = $subject ?: 'General Inquiry';

$db = getDB();
$stmt = $db->prepare("INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("sssss", $name, $email, $phone, $subjectLabel, $message);

if (!$stmt->execute()) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to save message']);
    exit;
}

// Send email notification
$to = SITE_EMAIL;
$fromEmail = 'no-reply@decl.com.pk';
$fromName = 'DECL Website';
$emailSubject = "New Contact Message: $subjectLabel - $name";
$emailBody = "Name: $name\nEmail: $email\nPhone: $phone\nSubject: $subjectLabel\n\nMessage:\n$message";
$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: ' . mb_encode_mimeheader($fromName, 'UTF-8') . " <{$fromEmail}>",
    "Reply-To: $email",
]);

$sent = @mail($to, $emailSubject, $emailBody, $headers);
if (!$sent) {
    error_log('DECL contact mail() failed for submission from ' . $email);
}

echo json_encode(['ok' => true, 'message' => 'Message sent successfully']);
