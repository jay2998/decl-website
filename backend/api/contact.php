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

// Send email notification (primary Gmail + cPanel mailbox copy as backup)
$fromEmail = 'no-reply@decl.com.pk';
$fromName = 'DECL Website';
$logoUrl = 'https://decl.com.pk/media/LogoDECL.png';
$e = function ($v) { return htmlspecialchars((string) $v, ENT_QUOTES, 'UTF-8'); };

$wrap = function ($title, $inner) use ($logoUrl) {
    return '<!DOCTYPE html>
<html><body style="margin:0;padding:0;background:#f4f6f8;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:24px;">
    <div style="background:#0a1a2e;border-radius:12px 12px 0 0;padding:24px;text-align:center;">
      <img src="' . $logoUrl . '" alt="DECL" width="120" style="display:inline-block;" />
    </div>
    <div style="background:#ffffff;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 12px 12px;padding:28px;">
' . $inner . '
    </div>
    <p style="text-align:center;font-size:11px;color:#9ca3af;margin-top:16px;">DECL — Developex Engineering &amp; Construction (Private Limited) · Lahore, Pakistan</p>
  </div>
</body></html>';
};

$buildMail = function ($toAddr, $subjectLine, $replyTo, $plainBody, $htmlBody) use ($fromName, $fromEmail) {
    $boundary = 'decl_' . bin2hex(random_bytes(12));
    $headers = implode("\r\n", [
        'MIME-Version: 1.0',
        'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
        'From: ' . mb_encode_mimeheader($fromName, 'UTF-8') . " <{$fromEmail}>",
        "Reply-To: $replyTo",
        'Date: ' . date(DATE_RFC2822),
    ]);
    return [
        $toAddr,
        $subjectLine,
        "--{$boundary}\r\n"
          . "Content-Type: text/plain; charset=UTF-8\r\n\r\n{$plainBody}\r\n"
          . "--{$boundary}\r\n"
          . "Content-Type: text/html; charset=UTF-8\r\n\r\n{$htmlBody}\r\n"
          . "--{$boundary}--",
        $headers,
    ];
};

// 1) Notification to DECL (sent separately to each mailbox for reliable delivery)
$subjectLabel = $subject ?: 'General Inquiry';
$emailSubject = "New Contact Message: $subjectLabel - $name";
$plainBody = "Name: $name\nEmail: $email\nPhone: $phone\nSubject: $subjectLabel\n\nMessage:\n$message";
$htmlBody = $wrap('New Contact Message', '
      <h2 style="margin:0 0 4px;font-size:20px;color:#0a1a2e;">New Contact Message</h2>
      <p style="margin:0 0 20px;font-size:13px;color:#6b7280;">' . $e($subjectLabel) . ' — received via decl.com.pk</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:8px 0;color:#6b7280;width:90px;">Name</td><td style="padding:8px 0;color:#111827;font-weight:600;">' . $e($name) . '</td></tr>
        <tr><td style="padding:8px 0;color:#6b7280;">Email</td><td style="padding:8px 0;"><a href="mailto:' . $e($email) . '" style="color:#c8762a;">' . $e($email) . '</a></td></tr>
        <tr><td style="padding:8px 0;color:#6b7280;">Phone</td><td style="padding:8px 0;color:#111827;">' . $e($phone ?: '—') . '</td></tr>
        <tr><td style="padding:8px 0;color:#6b7280;">Subject</td><td style="padding:8px 0;color:#111827;">' . $e($subjectLabel) . '</td></tr>
      </table>
      <div style="margin-top:20px;padding:16px;background:#f9fafb;border-left:3px solid #c8762a;border-radius:4px;">
        <div style="font-size:12px;color:#6b7280;margin-bottom:6px;text-transform:uppercase;letter-spacing:1px;">Message</div>
        <div style="font-size:14px;color:#111827;line-height:1.6;white-space:pre-wrap;">' . $e($message) . '</div>
      </div>
      <p style="margin:24px 0 0;font-size:12px;color:#9ca3af;">Reply directly to this email to respond to ' . $e($name) . '.</p>');

// 2) Auto-acknowledgment to the enquirer
$ackSubject = 'We have received your message – DECL';
$ackPlain = "Dear $name,\n\nThank you for contacting DECL (Developex Engineering & Construction). We have received your message regarding \"$subjectLabel\" and our team will get back to you via email shortly.\n\nIf your matter is urgent, you can also reach us at +92 42 37180101 or +92 337 7486486.\n\nBest regards,\nDECL Team\nLahore, Pakistan";
$ackHtml = $wrap('Message Received', '
      <h2 style="margin:0 0 4px;font-size:20px;color:#0a1a2e;">Thank you, ' . $e($name) . '!</h2>
      <p style="margin:0 0 16px;font-size:14px;color:#374151;line-height:1.6;">We have received your message regarding <strong>' . $e($subjectLabel) . '</strong> and our team will get back to you via email shortly.</p>
      <div style="margin-top:8px;padding:16px;background:#f9fafb;border-left:3px solid #c8762a;border-radius:4px;">
        <div style="font-size:12px;color:#6b7280;margin-bottom:6px;text-transform:uppercase;letter-spacing:1px;">Your message</div>
        <div style="font-size:14px;color:#111827;line-height:1.6;white-space:pre-wrap;">' . $e($message) . '</div>
      </div>
      <p style="margin:20px 0 0;font-size:13px;color:#6b7280;">If your matter is urgent, call us at <strong>+92 42 37180101</strong> or WhatsApp <strong>+92 337 7486486</strong>.</p>
      <p style="margin:16px 0 0;font-size:14px;color:#111827;">Best regards,<br><strong>DECL Team</strong><br><span style="color:#6b7280;font-size:13px;">Lahore, Pakistan</span></p>');

$envelopeFrom = '-f' . $fromEmail;
foreach ([SITE_EMAIL, 'info@decl.com.pk'] as $addr) {
    [$t, $s, $b, $h] = $buildMail($addr, $emailSubject, $email, $plainBody, $htmlBody);
    if (!@mail($t, $s, $b, $h, $envelopeFrom)) {
        error_log('DECL contact notification mail() failed for ' . $addr);
    }
}
[$t, $s, $b, $h] = $buildMail($email, $ackSubject, $fromEmail, $ackPlain, $ackHtml);
if (!@mail($t, $s, $b, $h, $envelopeFrom)) {
    error_log('DECL contact auto-reply mail() failed for ' . $email);
}

echo json_encode(['ok' => true, 'message' => 'Message sent successfully']);
