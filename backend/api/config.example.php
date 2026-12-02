<?php
/**
 * Zavyora Tech — Hostinger Business Email SMTP Configuration Template
 * Copy to config.php on the server and set your Hostinger Business Email credentials.
 */
return [
    'smtp_host'       => 'smtp.hostinger.com',
    'smtp_port'       => 465,
    'smtp_encryption' => 'ssl', // 'ssl' (465) or 'tls' (587)
    'smtp_user'       => 'info@zavyoratech.com',
    'smtp_pass'       => '', // Set your Hostinger Business Email password here
    'from_name'       => 'Zavyora Tech',
    'from_email'      => 'info@zavyoratech.com',
    'to_email'        => 'info@zavyoratech.com',
];
