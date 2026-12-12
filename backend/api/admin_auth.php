<?php
declare(strict_types=1);

/**
 * Zavyora Tech — Admin Authentication Helper & Endpoint
 * Supports bcrypt-hashed credentials, HMAC-SHA256 signed Bearer tokens (7-day TTL),
 * login, token verification, and secure password changes.
 */

function zavyora_data_dir(): string {
    $dir = __DIR__ . '/data';
    if (!is_dir($dir)) {
        @mkdir($dir, 0750, true);
    }
    return $dir;
}

function zavyora_get_secret(): string {
    $file = zavyora_data_dir() . '/admin_secret.key';
    if (file_exists($file)) {
        $s = trim((string) file_get_contents($file));
        if (strlen($s) >= 32) {
            return $s;
        }
    }
    $secret = bin2hex(random_bytes(32));
    @file_put_contents($file, $secret, LOCK_EX);
    return $secret;
}

function zavyora_get_credentials(): array {
    $file = zavyora_data_dir() . '/admin_credentials.json';
    if (file_exists($file)) {
        $data = json_decode((string) file_get_contents($file), true);
        if (is_array($data) && !empty($data['username']) && !empty($data['password_hash'])) {
            return $data;
        }
    }
    // Bootstrap default credentials on first run (can be changed anytime in Admin Settings)
    $creds = [
        'username'      => 'admin',
        'password_hash' => password_hash('Zavyora@Admin2026', PASSWORD_BCRYPT),
        'updated_at'    => gmdate('Y-m-d\TH:i:s\Z'),
    ];
    @file_put_contents($file, json_encode($creds, JSON_PRETTY_PRINT), LOCK_EX);
    return $creds;
}

function zavyora_issue_token(string $username): string {
    $payload = base64_encode(json_encode([
        'u'   => $username,
        'iat' => time(),
        'exp' => time() + (7 * 86400),
    ]));
    $sig = hash_hmac('sha256', $payload, zavyora_get_secret());
    return $payload . '.' . $sig;
}

function zavyora_extract_bearer_token(): string {
    $hdr = $_SERVER['HTTP_AUTHORIZATION']
        ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
        ?? '';
    if ($hdr === '' && function_exists('apache_request_headers')) {
        $headers = apache_request_headers();
        foreach ($headers as $k => $v) {
            if (strtolower($k) === 'authorization') {
                $hdr = (string) $v;
                break;
            }
        }
    }
    if (preg_match('/^Bearer\s+(.+)$/i', trim($hdr), $m)) {
        return trim($m[1]);
    }
    return '';
}

function zavyora_verify_token(?string $token = null): ?array {
    $token = $token ?? zavyora_extract_bearer_token();
    if ($token === '' || !str_contains($token, '.')) {
        return null;
    }
    [$payloadB64, $sig] = explode('.', $token, 2);
    $expected = hash_hmac('sha256', $payloadB64, zavyora_get_secret());
    if (!hash_equals($expected, $sig)) {
        return null;
    }
    $decoded = json_decode((string) base64_decode($payloadB64, true), true);
    if (!is_array($decoded) || empty($decoded['exp']) || (int) $decoded['exp'] < time()) {
        return null;
    }
    return $decoded;
}

function zavyora_require_admin(): array {
    $session = zavyora_verify_token();
    if (!$session) {
        http_response_code(401);
        echo json_encode(['ok' => false, 'error' => 'Unauthorized. Please log in to the Admin Portal.']);
        exit;
    }
    return $session;
}

// Execute HTTP endpoint only when called directly
if (realpath(__FILE__) === realpath($_SERVER['SCRIPT_FILENAME'] ?? '')) {
    header('Content-Type: application/json; charset=UTF-8');
    header('Cache-Control: no-store, no-cache, must-revalidate');
    header('Access-Control-Allow-Origin: https://zavyoratech.com');
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(204);
        exit;
    }

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $session = zavyora_verify_token();
        echo json_encode([
            'ok'            => (bool) $session,
            'authenticated' => (bool) $session,
            'username'      => $session['u'] ?? null,
        ]);
        exit;
    }

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
        exit;
    }

    $input = json_decode((string) file_get_contents('php://input'), true);
    if (!is_array($input)) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Invalid JSON body']);
        exit;
    }

    $action = (string) ($input['action'] ?? 'login');

    if ($action === 'login') {
        $username = trim((string) ($input['username'] ?? ''));
        $password = (string) ($input['password'] ?? '');
        $creds = zavyora_get_credentials();

        if (hash_equals((string) $creds['username'], $username) && password_verify($password, (string) $creds['password_hash'])) {
            echo json_encode([
                'ok'       => true,
                'token'    => zavyora_issue_token($username),
                'username' => $username,
            ]);
            exit;
        }

        usleep(350000); // Mild brute-force delay
        http_response_code(401);
        echo json_encode(['ok' => false, 'error' => 'Invalid username or password.']);
        exit;
    }

    if ($action === 'change_password') {
        $session = zavyora_require_admin();
        $current = (string) ($input['currentPassword'] ?? '');
        $next    = (string) ($input['newPassword'] ?? '');
        $newUser = trim((string) ($input['newUsername'] ?? $session['u']));

        if (strlen($next) < 8) {
            http_response_code(422);
            echo json_encode(['ok' => false, 'error' => 'New password must be at least 8 characters.']);
            exit;
        }

        $creds = zavyora_get_credentials();
        if (!password_verify($current, (string) $creds['password_hash'])) {
            http_response_code(401);
            echo json_encode(['ok' => false, 'error' => 'Current password is incorrect.']);
            exit;
        }

        $updated = [
            'username'      => $newUser !== '' ? $newUser : $creds['username'],
            'password_hash' => password_hash($next, PASSWORD_BCRYPT),
            'updated_at'    => gmdate('Y-m-d\TH:i:s\Z'),
        ];
        @file_put_contents(zavyora_data_dir() . '/admin_credentials.json', json_encode($updated, JSON_PRETTY_PRINT), LOCK_EX);

        echo json_encode([
            'ok'       => true,
            'token'    => zavyora_issue_token($updated['username']),
            'username' => $updated['username'],
            'message'  => 'Admin credentials updated successfully.',
        ]);
        exit;
    }

    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Unknown action']);
}
