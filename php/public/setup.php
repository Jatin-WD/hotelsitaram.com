<?php
declare(strict_types=1);
require dirname(__DIR__) . '/src/bootstrap.php';
session_start();
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        csrf_check();
        $email = strtolower(trim($_POST['email'] ?? ''));
        $password = (string)($_POST['password'] ?? '');
        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 10) throw new RuntimeException('Use a valid email and a password of at least 10 characters.');
        $count = (int)db()->query('SELECT COUNT(*) FROM users')->fetchColumn();
        if ($count > 0) throw new RuntimeException('Setup is already complete.');
        $id = 'usr_' . bin2hex(random_bytes(10));
        $stmt = db()->prepare('INSERT INTO users (id,email,password_hash,role) VALUES (?,?,?,?)');
        $stmt->execute([$id,$email,password_hash($password,PASSWORD_DEFAULT),'SUPER_ADMIN']);
        $_SESSION['user_id'] = $id;
        redirect('/admin');
    } catch (Throwable $e) { $error = $e->getMessage(); }
}
?><!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Initial setup — Hotel Sita Ram</title><style>body{margin:0;background:#faf8f3;color:#193c35;font:16px Arial;display:grid;place-items:center;min-height:100vh}.card{background:#fff;border:1px solid #e6e3dc;padding:32px;max-width:460px;width:calc(100% - 44px)}h1{font:34px Georgia;margin-top:0}label{display:block;margin:18px 0;color:#727970}input{display:block;width:100%;padding:12px;margin-top:7px;border:1px solid #e6e3dc;box-sizing:border-box}.button{background:#193c35;color:white;border:0;padding:13px 20px;cursor:pointer}.error{color:#9b2c2c;background:#fff0f0;padding:10px}</style></head><body><main class="card"><h1>Hotel Sita Ram</h1><p>Create the first Super Admin account.</p><?php if($error): ?><p class="error"><?= e($error) ?></p><?php endif; ?><form method="post"><input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>"><label>Email<input type="email" name="email" required></label><label>Password<input type="password" name="password" minlength="10" required></label><button class="button">Create admin account</button></form></main></body></html>
