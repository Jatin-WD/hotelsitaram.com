<?php
declare(strict_types=1);
require dirname(__DIR__) . '/src/auth.php';
session_start();
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try { csrf_check(); if (login_user((string)($_POST['email'] ?? ''),(string)($_POST['password'] ?? ''))) redirect('/admin'); $error='Invalid email or password.'; } catch (Throwable) { $error='Unable to sign in. Check the database configuration.'; }
}
?><!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Staff login</title><style>body{margin:0;background:#faf8f3;color:#193c35;font:16px Arial;display:grid;place-items:center;min-height:100vh}.card{background:#fff;border:1px solid #e6e3dc;padding:32px;max-width:420px;width:calc(100% - 44px)}h1{font:34px Georgia}label{display:block;margin:18px 0;color:#727970}input{display:block;width:100%;padding:12px;margin-top:7px;box-sizing:border-box;border:1px solid #e6e3dc}.button{background:#193c35;color:#fff;border:0;padding:13px 20px;cursor:pointer}.error{color:#9b2c2c}</style></head><body><main class="card"><h1>Staff login</h1><?php if($error): ?><p class="error"><?= e($error) ?></p><?php endif; ?><form method="post"><input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>"><label>Email<input type="email" name="email" required></label><label>Password<input type="password" name="password" required></label><button class="button">Sign in</button></form></main></body></html>
