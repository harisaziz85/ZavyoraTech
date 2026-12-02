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

$email = strtolower(trim((string) ($input['email'] ?? '')));

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please enter a valid email address.']);
    exit;
}

$dataDir = __DIR__ . '/data';
if (!is_dir($dataDir)) {
    @mkdir($dataDir, 0750, true);
}
$subFile = $dataDir . '/subscribers.json';

$subscribers = [];
if (file_exists($subFile)) {
    $decoded = json_decode((string) file_get_contents($subFile), true);
    if (is_array($decoded)) {
        $subscribers = $decoded;
    }
}

foreach ($subscribers as $sub) {
    if (isset($sub['email']) && strtolower((string) $sub['email']) === $email) {
        echo json_encode([
            'ok' => true,
            'alreadySubscribed' => true,
            'message' => 'You are already subscribed to Zavyora Tech updates!',
        ]);
        exit;
    }
}

$subscribers[] = [
    'email'     => $email,
    'timestamp' => gmdate('Y-m-d\TH:i:s\Z'),
    'ip'        => $_SERVER['REMOTE_ADDR'] ?? '',
];

@file_put_contents($subFile, json_encode($subscribers, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);

$e = static fn(string $v): string => htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$cfg = zavyora_load_config();
$adminEmail = $cfg['to_email'] ?? 'info@zavyoratech.com';

// Notify Hostinger Business Email of new subscriber
$adminHtml = '
<div style="font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif; background:#030712; color:#f1f5f9; padding:28px; border-radius:16px; max-width:560px; margin:0 auto; border:1px solid #1e293b;">
  <div style="border-bottom:1px solid #1e293b; padding-bottom:14px; margin-bottom:20px;">
    <span style="font-size:18px; font-weight:800; color:#ffffff;">Zavyora <span style="color:#00A7E1;">Tech</span></span>
    <span style="float:right; font-size:11px; color:#00E5FF; font-family:monospace;">NEW SUBSCRIBER</span>
  </div>
  <p style="font-size:15px; color:#e2e8f0; margin:0 0 12px;">A new visitor subscribed to your newsletter:</p>
  <div style="padding:14px 18px; background:#0f172a; border:1px solid #00A7E1; border-radius:12px; color:#00E5FF; font-size:16px; font-weight:600;">
    ' . $e($email) . '
  </div>
  <p style="margin-top:18px; font-size:12px; color:#64748b;">Total subscribers recorded: ' . count($subscribers) . ' • ' . gmdate('Y-m-d H:i:s') . ' UTC</p>
</div>';

$adminSend = zavyora_send_email(
    $adminEmail,
    'New Newsletter Subscriber: ' . $email,
    $adminHtml,
    $email
);

// Send Welcome email to the subscriber
$welcomeHtml = '
<div style="font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif; background:#030712; color:#f1f5f9; padding:32px; border-radius:16px; max-width:580px; margin:0 auto; border:1px solid #1e293b;">
  <div style="border-bottom:1px solid #1e293b; padding-bottom:16px; margin-bottom:22px;">
    <span style="font-size:20px; font-weight:800; color:#ffffff;">Zavyora <span style="color:#00A7E1;">Tech</span></span>
  </div>
  <h2 style="margin:0 0 12px; color:#ffffff; font-size:20px;">Welcome to the Zavyora Tech Newsletter!</h2>
  <p style="font-size:14px; color:#cbd5e1; line-height:1.7;">
    Thank you for subscribing. You will receive curated insights on modern software architecture, AI automation, cloud engineering, and new product launches from our team.
  </p>
  <p style="margin-top:20px; font-size:13px; color:#94a3b8;">
    Best regards,<br/>
    <strong style="color:#ffffff;">Zavyora Tech Team</strong><br/>
    Rehman Plaza, University Road, Sargodha • <a href="https://zavyoratech.com" style="color:#00E5FF; text-decoration:none;">zavyoratech.com</a>
  </p>
</div>';

@zavyora_send_email(
    $email,
    'Welcome to Zavyora Tech Newsletter',
    $welcomeHtml,
    $adminEmail,
    'Zavyora Tech'
);

echo json_encode([
    'ok' => true,
    'emailSent' => $adminSend['ok'],
    'message' => 'Thank you for subscribing! Check your inbox for confirmation.',
]);
