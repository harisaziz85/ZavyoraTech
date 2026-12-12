<?php
declare(strict_types=1);

/**
 * Zavyora Tech — Admin Protected Image Upload Endpoint
 * Saves verified images (JPG, PNG, WEBP, GIF, max 5MB) to /public_html/uploads/
 * with PHP execution disabled inside /uploads/.
 */

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate');
header('Access-Control-Allow-Origin: https://zavyoratech.com');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

require_once __DIR__ . '/admin_auth.php';
zavyora_require_admin();

if (empty($_FILES['file']) || !is_uploaded_file($_FILES['file']['tmp_name'])) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'No image file received']);
    exit;
}

$file = $_FILES['file'];
if ($file['error'] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Upload error code: ' . $file['error']]);
    exit;
}

if ($file['size'] > 5 * 1024 * 1024) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Image must be 5 MB or smaller']);
    exit;
}

$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = (string) $finfo->file($file['tmp_name']);
$extMap = [
    'image/jpeg' => 'jpg',
    'image/png'  => 'png',
    'image/webp' => 'webp',
    'image/gif'  => 'gif',
];

if (!isset($extMap[$mime])) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Only JPG, PNG, WEBP, or GIF images are allowed']);
    exit;
}

$uploadsDir = dirname(__DIR__) . '/uploads';
if (!is_dir($uploadsDir)) {
    @mkdir($uploadsDir, 0755, true);
}

// Ensure no scripts can ever execute inside /uploads/
$uploadsHtaccess = $uploadsDir . '/.htaccess';
if (!file_exists($uploadsHtaccess)) {
    @file_put_contents($uploadsHtaccess, "php_flag engine off\nOptions -ExecCGI\nRemoveHandler .php .phtml .php3 .php4 .php5\n");
}

$safeName = 'zavyora_' . date('Ymd_His') . '_' . bin2hex(random_bytes(4)) . '.' . $extMap[$mime];
$destPath = $uploadsDir . '/' . $safeName;

if (!move_uploaded_file($file['tmp_name'], $destPath)) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Could not store uploaded image']);
    exit;
}

echo json_encode([
    'ok'  => true,
    'url' => '/uploads/' . $safeName,
], JSON_UNESCAPED_SLASHES);
