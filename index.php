<?php
// Serve the main page through PHP so Glint and account features use the server API.
declare(strict_types=1);

header('Content-Type: text/html; charset=UTF-8');

$html = file_get_contents(__DIR__ . '/index.html');
if ($html === false) {
    http_response_code(500);
    echo 'index.html was not found.';
    exit;
}

// Set the PHP flag before the redirect script in index.html runs.
$html = str_replace('<head>', '<head><script>window.HAMARTECH_PHP = true;</script>', $html);

echo $html;
