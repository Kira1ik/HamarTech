<?php
// Server settings only. Never put these values in JavaScript.
// Environment variables take priority; otherwise fill the empty strings.

// Block direct browser access to this file; it is only meant to be included.
if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === realpath(__FILE__)) {
    http_response_code(404);
    exit;
}

$config = [
    'notification_email' => getenv('HAMARTECH_NOTIFY_TO') ?: '',
    'from_email' => getenv('HAMARTECH_MAIL_FROM') ?: '',
    'admin_password_hash' => getenv('HAMARTECH_ADMIN_HASH') ?: '',
    // OpenAI key and model are used only by the PHP server.
    'ai_api_key' => getenv('HAMARTECH_AI_KEY') ?: (getenv('OPENAI_API_KEY') ?: ''),
    'ai_model' => getenv('HAMARTECH_AI_MODEL') ?: 'gpt-4o-mini',
];

// Optional private overrides. config.local.php is ignored by git.
$localConfig = __DIR__ . '/config.local.php';
if (is_file($localConfig)) {
    $overrides = require $localConfig;
    if (is_array($overrides)) {
        $config = array_replace($config, $overrides);
    }
}

return $config;
