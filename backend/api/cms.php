<?php
declare(strict_types=1);

/**
 * Zavyora Tech — Live CMS Content API
 * GET  /api/cms.php  -> Publicly serves live CMS content (blogs, projects, products, testimonials, services, faqs)
 * POST /api/cms.php  -> Admin-protected write endpoint (updates individual section or full CMS payload)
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

$cmsFile    = zavyora_data_dir() . '/cms.json';
$backupFile = zavyora_data_dir() . '/cms.backup.json';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (!file_exists($cmsFile)) {
        echo json_encode(['ok' => true, 'data' => null]);
        exit;
    }
    $decoded = json_decode((string) file_get_contents($cmsFile), true);
    echo json_encode([
        'ok'        => true,
        'data'      => is_array($decoded) ? $decoded : null,
        'updatedAt' => gmdate('Y-m-d\TH:i:s\Z', (int) filemtime($cmsFile)),
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    zavyora_require_admin();

    $input = json_decode((string) file_get_contents('php://input'), true);
    if (!is_array($input)) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Invalid JSON payload']);
        exit;
    }

    $current = [];
    if (file_exists($cmsFile)) {
        $existing = json_decode((string) file_get_contents($cmsFile), true);
        if (is_array($existing)) {
            $current = $existing;
            @copy($cmsFile, $backupFile);
        }
    }

    $allowedSections = ['blogs', 'projects', 'products', 'testimonials', 'services', 'faqs'];

    if (isset($input['section'], $input['items']) && in_array($input['section'], $allowedSections, true) && is_array($input['items'])) {
        $current[$input['section']] = $input['items'];
    } elseif (isset($input['data']) && is_array($input['data'])) {
        foreach ($allowedSections as $sec) {
            if (isset($input['data'][$sec]) && is_array($input['data'][$sec])) {
                $current[$sec] = $input['data'][$sec];
            }
        }
    } else {
        http_response_code(422);
        echo json_encode(['ok' => false, 'error' => 'Provide either { section, items } or { data }']);
        exit;
    }

    $current['_updatedAt'] = gmdate('Y-m-d\TH:i:s\Z');

    $written = @file_put_contents(
        $cmsFile,
        json_encode($current, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
        LOCK_EX
    );

    if ($written === false) {
        http_response_code(500);
        echo json_encode(['ok' => false, 'error' => 'Failed to save CMS data on server']);
        exit;
    }

    echo json_encode([
        'ok'        => true,
        'updatedAt' => $current['_updatedAt'],
        'data'      => $current,
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

http_response_code(405);
echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
