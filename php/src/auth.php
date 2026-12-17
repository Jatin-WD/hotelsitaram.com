<?php
declare(strict_types=1);
require_once __DIR__ . '/bootstrap.php';

function current_user(): ?array {
    if (empty($_SESSION['user_id'])) return null;
    $stmt = db()->prepare('SELECT id,email,role FROM users WHERE id=? LIMIT 1');
    $stmt->execute([$_SESSION['user_id']]);
    return $stmt->fetch() ?: null;
}

function require_user(): array {
    $user = current_user();
    if (!$user) redirect('/login');
    return $user;
}

function require_role(array $roles): array {
    $user = require_user();
    if (!in_array($user['role'], $roles, true)) { http_response_code(403); exit('Forbidden'); }
    return $user;
}

function login_user(string $email, string $password): bool {
    $stmt = db()->prepare('SELECT id,password_hash FROM users WHERE email=? LIMIT 1');
    $stmt->execute([strtolower(trim($email))]);
    $user = $stmt->fetch();
    if (!$user || !password_verify($password, $user['password_hash'])) return false;
    session_regenerate_id(true);
    $_SESSION['user_id'] = $user['id'];
    return true;
}

function logout_user(): void { $_SESSION = []; session_destroy(); }
