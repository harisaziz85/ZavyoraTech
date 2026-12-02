<?php
/**
 * Lightweight Zero-Dependency PHP SMTP Mailer for Hostinger Business Email
 * Supports SSL (port 465) and STARTTLS (port 587) on smtp.hostinger.com,
 * with graceful fallback to native PHP mail() if SMTP password is not yet configured.
 */

function zavyora_load_config(): array {
    $configFile = __DIR__ . '/config.php';
    if (file_exists($configFile)) {
        $cfg = require $configFile;
        if (is_array($cfg)) {
            return $cfg;
        }
    }
    return require __DIR__ . '/config.example.php';
}

function zavyora_sanitize_header(string $value): string {
    return trim(str_replace(["\r", "\n"], '', $value));
}

function zavyora_smtp_read($socket): string {
    $data = '';
    while (($line = fgets($socket, 515)) !== false) {
        $data .= $line;
        if (strlen($line) >= 4 && $line[3] === ' ') {
            break;
        }
    }
    return $data;
}

function zavyora_smtp_cmd($socket, string $cmd, array $expectedCodes): array {
    fwrite($socket, $cmd . "\r\n");
    $resp = zavyora_smtp_read($socket);
    $code = (int) substr($resp, 0, 3);
    if (!in_array($code, $expectedCodes, true)) {
        return ['ok' => false, 'error' => trim($resp)];
    }
    return ['ok' => true, 'response' => $resp];
}

function zavyora_send_email(
    string $toEmail,
    string $subject,
    string $htmlBody,
    ?string $replyToEmail = null,
    ?string $replyToName = null
): array {
    $cfg = zavyora_load_config();
    $fromEmail = zavyora_sanitize_header($cfg['from_email'] ?? 'info@zavyoratech.com');
    $fromName  = zavyora_sanitize_header($cfg['from_name'] ?? 'Zavyora Tech');
    $toEmail   = zavyora_sanitize_header($toEmail);
    $subject   = zavyora_sanitize_header($subject);

    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    $domain = substr(strrchr($fromEmail, '@'), 1) ?: 'zavyoratech.com';
    $messageId = '<' . bin2hex(random_bytes(12)) . '@' . $domain . '>';

    $headers = [
        'Date: ' . date('r'),
        'Message-ID: ' . $messageId,
        'From: "' . addslashes($fromName) . '" <' . $fromEmail . '>',
        'To: <' . $toEmail . '>',
        'Subject: ' . $encodedSubject,
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
    ];

    if ($replyToEmail) {
        $safeReplyEmail = zavyora_sanitize_header($replyToEmail);
        $safeReplyName  = $replyToName ? zavyora_sanitize_header($replyToName) : '';
        $replyHeader = $safeReplyName
            ? 'Reply-To: "' . addslashes($safeReplyName) . '" <' . $safeReplyEmail . '>'
            : 'Reply-To: <' . $safeReplyEmail . '>';
        $headers[] = $replyHeader;
    }

    $smtpUser = trim((string) ($cfg['smtp_user'] ?? ''));
    $smtpPass = (string) ($cfg['smtp_pass'] ?? '');
    $smtpHost = trim((string) ($cfg['smtp_host'] ?? 'smtp.hostinger.com'));
    $smtpPort = (int) ($cfg['smtp_port'] ?? 465);
    $smtpEnc  = strtolower((string) ($cfg['smtp_encryption'] ?? 'ssl'));

    // Fallback to native Hostinger PHP mail() if SMTP password is not configured yet
    if ($smtpPass === '' || $smtpPass === 'YOUR_HOSTINGER_EMAIL_PASSWORD') {
        $mailHeaders = implode("\r\n", array_filter($headers, static function ($h) {
            return stripos($h, 'To:') !== 0 && stripos($h, 'Subject:') !== 0;
        }));
        $sent = @mail($toEmail, $encodedSubject, chunk_split(base64_encode($htmlBody)), $mailHeaders, '-f ' . $fromEmail);
        return $sent
            ? ['ok' => true, 'method' => 'php_mail']
            : ['ok' => false, 'method' => 'php_mail', 'error' => 'SMTP password not configured and mail() failed.'];
    }

    $remote = ($smtpEnc === 'ssl' ? 'ssl://' : 'tcp://') . $smtpHost . ':' . $smtpPort;
    $context = stream_context_create([
        'ssl' => [
            'verify_peer' => true,
            'verify_peer_name' => true,
            'allow_self_signed' => false,
        ],
    ]);

    $socket = @stream_socket_client($remote, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $context);
    if (!$socket) {
        return ['ok' => false, 'method' => 'smtp', 'error' => "SMTP connect error ($errno): $errstr"];
    }
    stream_set_timeout($socket, 15);

    $greeting = zavyora_smtp_read($socket);
    if ((int) substr($greeting, 0, 3) !== 220) {
        fclose($socket);
        return ['ok' => false, 'method' => 'smtp', 'error' => 'Bad greeting: ' . trim($greeting)];
    }

    $res = zavyora_smtp_cmd($socket, 'EHLO ' . $domain, [250]);
    if (!$res['ok']) {
        fclose($socket);
        return $res;
    }

    if ($smtpEnc === 'tls') {
        $res = zavyora_smtp_cmd($socket, 'STARTTLS', [220]);
        if (!$res['ok']) {
            fclose($socket);
            return $res;
        }
        if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            fclose($socket);
            return ['ok' => false, 'method' => 'smtp', 'error' => 'Failed to enable TLS encryption'];
        }
        $res = zavyora_smtp_cmd($socket, 'EHLO ' . $domain, [250]);
        if (!$res['ok']) {
            fclose($socket);
            return $res;
        }
    }

    $res = zavyora_smtp_cmd($socket, 'AUTH LOGIN', [334]);
    if (!$res['ok']) { fclose($socket); return $res; }

    $res = zavyora_smtp_cmd($socket, base64_encode($smtpUser), [334]);
    if (!$res['ok']) { fclose($socket); return $res; }

    $res = zavyora_smtp_cmd($socket, base64_encode($smtpPass), [235]);
    if (!$res['ok']) { fclose($socket); return $res; }

    $res = zavyora_smtp_cmd($socket, 'MAIL FROM:<' . $fromEmail . '>', [250]);
    if (!$res['ok']) { fclose($socket); return $res; }

    $res = zavyora_smtp_cmd($socket, 'RCPT TO:<' . $toEmail . '>', [250, 251]);
    if (!$res['ok']) { fclose($socket); return $res; }

    $res = zavyora_smtp_cmd($socket, 'DATA', [354]);
    if (!$res['ok']) { fclose($socket); return $res; }

    $body = implode("\r\n", $headers) . "\r\n\r\n" . chunk_split(base64_encode($htmlBody));
    $body = str_replace("\r\n.", "\r\n..", $body);
    fwrite($socket, $body . "\r\n.\r\n");

    $dataResp = zavyora_smtp_read($socket);
    if ((int) substr($dataResp, 0, 3) !== 250) {
        fclose($socket);
        return ['ok' => false, 'method' => 'smtp', 'error' => 'DATA rejected: ' . trim($dataResp)];
    }

    @fwrite($socket, "QUIT\r\n");
    fclose($socket);

    return ['ok' => true, 'method' => 'smtp'];
}
