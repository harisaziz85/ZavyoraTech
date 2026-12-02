<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: https://zavyoratech.com');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

require_once __DIR__ . '/smtp_mailer.php';

$raw = file_get_contents('php://input');
$input = json_decode($raw ?: '', true);
if (!is_array($input)) {
    $input = $_POST;
}

// Honeypot spam trap
if (!empty($input['website'])) {
    echo json_encode(['ok' => true, 'message' => 'Thank you for your inquiry.']);
    exit;
}

$name    = trim((string) ($input['name'] ?? ''));
$email   = trim((string) ($input['email'] ?? ''));
$company = trim((string) ($input['company'] ?? ''));
$phone   = trim((string) ($input['phone'] ?? ''));
$service = trim((string) ($input['service'] ?? 'General Inquiry'));
$budget  = trim((string) ($input['budget'] ?? 'Not specified'));
$message = trim((string) ($input['message'] ?? ''));

if ($name === '' || mb_strlen($name) < 2) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please enter your full name.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please enter a valid email address.']);
    exit;
}

if ($message === '' || mb_strlen($message) < 5) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please provide brief details about your project.']);
    exit;
}

// Save record safely to server-side protected JSON log
$dataDir = __DIR__ . '/data';
if (!is_dir($dataDir)) {
    @mkdir($dataDir, 0750, true);
}
$logFile = $dataDir . '/contacts.json';
$entry = [
    'id'        => bin2hex(random_bytes(8)),
    'timestamp' => gmdate('Y-m-d\TH:i:s\Z'),
    'name'      => $name,
    'email'     => $email,
    'company'   => $company,
    'phone'     => $phone,
    'service'   => $service,
    'budget'    => $budget,
    'message'   => $message,
    'ip'        => $_SERVER['REMOTE_ADDR'] ?? '',
];

$records = [];
if (file_exists($logFile)) {
    $decoded = json_decode((string) file_get_contents($logFile), true);
    if (is_array($decoded)) {
        $records = $decoded;
    }
}
$records[] = $entry;
@file_put_contents($logFile, json_encode($records, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);

// Escape for HTML email
$e = static fn(string $v): string => htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

$cfg = zavyora_load_config();
$adminEmail = $cfg['to_email'] ?? 'info@zavyoratech.com';

$adminHtml = '
<div style="font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif; background:#030712; color:#f1f5f9; padding:32px; border-radius:16px; max-width:620px; margin:0 auto; border:1px solid #1e293b;">
  <div style="border-bottom:1px solid #1e293b; padding-bottom:16px; margin-bottom:24px;">
    <span style="font-size:20px; font-weight:800; color:#ffffff;">Zavyora <span style="color:#00A7E1;">Tech</span></span>
    <span style="float:right; font-size:12px; color:#00E5FF; font-family:monospace;">NEW PROJECT INQUIRY</span>
  </div>
  <h2 style="margin:0 0 18px; color:#ffffff; font-size:20px;">New Contact Form Submission</h2>
  <table style="width:100%; border-collapse:collapse; font-size:14px;">
    <tr><td style="padding:8px 0; color:#94a3b8; width:140px;">Full Name:</td><td style="padding:8px 0; color:#ffffff; font-weight:600;">' . $e($name) . '</td></tr>
    <tr><td style="padding:8px 0; color:#94a3b8;">Email:</td><td style="padding:8px 0; color:#00E5FF;"><a href="mailto:' . $e($email) . '" style="color:#00E5FF; text-decoration:none;">' . $e($email) . '</a></td></tr>
    <tr><td style="padding:8px 0; color:#94a3b8;">Company:</td><td style="padding:8px 0; color:#e2e8f0;">' . $e($company !== '' ? $company : 'Not provided') . '</td></tr>
    <tr><td style="padding:8px 0; color:#94a3b8;">Phone:</td><td style="padding:8px 0; color:#e2e8f0;">' . $e($phone !== '' ? $phone : 'Not provided') . '</td></tr>
    <tr><td style="padding:8px 0; color:#94a3b8;">Service:</td><td style="padding:8px 0; color:#e2e8f0;">' . $e($service) . '</td></tr>
    <tr><td style="padding:8px 0; color:#94a3b8;">Budget:</td><td style="padding:8px 0; color:#e2e8f0;">' . $e($budget) . '</td></tr>
  </table>
  <div style="margin-top:20px; padding:16px; background:#0f172a; border:1px solid #1e293b; border-radius:12px;">
    <div style="font-size:12px; color:#94a3b8; text-transform:uppercase; letter-spacing:1px; margin-bottom:8px;">Project Brief</div>
    <div style="font-size:14px; color:#f8fafc; line-height:1.6; white-space:pre-wrap;">' . $e($message) . '</div>
  </div>
  <p style="margin-top:20px; font-size:12px; color:#64748b;">Received from zavyoratech.com at ' . gmdate('Y-m-d H:i:s') . ' UTC. Hit Reply to respond directly to ' . $e($name) . '.</p>
</div>';

$adminSend = zavyora_send_email(
    $adminEmail,
    'New Project Inquiry from ' . $name . ' — Zavyora Tech',
    $adminHtml,
    $email,
    $name
);

// Send clean confirmation email to client
$clientHtml = '
<div style="font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif; background:#030712; color:#f1f5f9; padding:32px; border-radius:16px; max-width:600px; margin:0 auto; border:1px solid #1e293b;">
  <div style="border-bottom:1px solid #1e293b; padding-bottom:16px; margin-bottom:24px;">
    <span style="font-size:20px; font-weight:800; color:#ffffff;">Zavyora <span style="color:#00A7E1;">Tech</span></span>
  </div>
  <h2 style="margin:0 0 12px; color:#ffffff; font-size:20px;">We received your message, ' . $e($name) . '!</h2>
  <p style="font-size:14px; color:#cbd5e1; line-height:1.7;">
    Thank you for reaching out to Zavyora Tech. Our engineering team has received your project inquiry and will review your requirements and get back to you within 24 hours.
  </p>
  <div style="margin:20px 0; padding:16px; background:#0f172a; border:1px solid #1e293b; border-radius:12px; font-size:13px; color:#cbd5e1;">
    <strong style="color:#00E5FF; display:block; margin-bottom:6px;">Your Summary:</strong>
    ' . $e($message) . '
  </div>
  <p style="font-size:13px; color:#94a3b8; line-height:1.6;">
    Need urgent assistance? Call us directly at <strong style="color:#ffffff;">+92 329 1525284</strong> or reply to this email.<br/>
    Rehman Plaza, University Road, Sargodha
  </p>
</div>';

@zavyora_send_email(
    $email,
    'Thank you for contacting Zavyora Tech',
    $clientHtml,
    $adminEmail,
    'Zavyora Tech'
);

if (!$adminSend['ok']) {
    // Submission is still safely logged on disk, inform frontend cleanly
    echo json_encode([
        'ok' => true,
        'emailSent' => false,
        'message' => 'Your inquiry has been saved. Our team will reach out shortly.',
    ]);
    exit;
}

echo json_encode([
    'ok' => true,
    'emailSent' => true,
    'message' => 'Your inquiry has been sent successfully! We will respond within 24 hours.',
]);
