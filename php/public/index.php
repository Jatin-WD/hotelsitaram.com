<?php
declare(strict_types=1);

$configPath = dirname(__DIR__) . '/config.php';
$config = is_file($configPath) ? require $configPath : require dirname(__DIR__) . '/config.example.php';
session_start();

$path = trim(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/', '/');
if ($path === '') {
    $title = 'Hotel Sita Ram';
    $message = 'PHP + MySQL edition is ready for migration.';
} else {
    http_response_code(404);
    $title = 'Page not found';
    $message = 'This PHP route will be added during the migration.';
}
?><!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title><?= htmlspecialchars($title, ENT_QUOTES, 'UTF-8') ?></title><style>body{font-family:Arial,sans-serif;margin:0;background:#111;color:#fff;display:grid;place-items:center;min-height:100vh}.card{max-width:640px;padding:40px;border:1px solid #333;border-radius:18px;background:#1b1b1b}h1{margin-top:0;color:#eab308}p{color:#ccc;line-height:1.6}</style></head><body><main class="card"><h1><?= htmlspecialchars($title, ENT_QUOTES, 'UTF-8') ?></h1><p><?= htmlspecialchars($message, ENT_QUOTES, 'UTF-8') ?></p></main></body></html>
