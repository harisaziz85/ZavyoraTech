<?php
declare(strict_types=1);

/**
 * Zavyora Tech — Admin Protected Leads & Subscribers Inbox API
 */

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate');
header('Access-Control-Allow-Origin: https://zavyoratech.com');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

require_once __DIR__ . '/admin_auth.php';
zavyora_require_admin();

$dataDir = zavyora_data_dir();
$contactsFile    = $dataDir . '/contacts.json';
$subscribersFile = $dataDir . '/subscribers.json';

$readJson = static function (string $file): array {
    if (!file_exists($file)) return [];
    $decoded = json_decode((string) file_get_contents($file), true);
    return is_array($decoded) ? $decoded : [];
};

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $contacts    = array_reverse($readJson($contactsFile));
    $subscribers = array_reverse($readJson($subscribersFile));
    echo json_encode([
        'ok'          => true,
        'contacts'    => $contacts,
        'subscribers' => $subscribers,
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode((string) file_get_contents('php://input'), true);
    if (!is_array($input)) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Invalid JSON']);
        exit;
    }

    $action = (string) ($input['action'] ?? '');

    if ($action === 'delete_contact') {
        $targetId = (string) ($input['id'] ?? '');
        $list = $readJson($contactsFile);
        $filtered = array_values(array_filter($list, static fn($item) => (string) ($item['id'] ?? '') !== $targetId));
        @file_put_contents($contactsFile, json_encode($filtered, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
        echo json_encode(['ok' => true, 'contacts' => array_reverse($filtered)]);
        exit;
    }

    if ($action === 'delete_subscriber') {
        $targetEmail = strtolower(trim((string) ($input['email'] ?? '')));
        $list = $readJson($subscribersFile);
        $filtered = array_values(array_filter($list, static fn($item) => strtolower((string) ($item['email'] ?? '')) !== $targetEmail));
        @file_put_contents($subscribersFile, json_encode($filtered, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
        echo json_encode(['ok' => true, 'subscribers' => array_reverse($filtered)]);
        exit;
    }

    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Unknown action']);
    exit;
}

http_response_code(405);
echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
