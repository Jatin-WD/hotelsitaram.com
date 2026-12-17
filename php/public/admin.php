<?php
declare(strict_types=1);
require dirname(__DIR__) . '/src/auth.php';
session_start();
$user = require_user();
$counts = ['rooms'=>0,'bookings'=>0,'guests'=>0];
try { foreach (array_keys($counts) as $table) $counts[$table]=(int)db()->query("SELECT COUNT(*) FROM {$table}")->fetchColumn(); } catch (Throwable) {}
?><!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Admin dashboard</title><style>body{margin:0;background:#f4f5f3;color:#202723;font:15px Arial}.top{background:#193c35;color:#fff;padding:22px 6vw;display:flex;justify-content:space-between}.wrap{max-width:1200px;margin:auto;padding:40px 22px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:18px}.card{background:#fff;padding:24px;border:1px solid #e6e3dc}.number{font-size:34px;color:#193c35;font-weight:bold}.muted{color:#727970}</style></head><body><header class="top"><strong>Hotel Sita Ram PMS</strong><span><?= e($user['email']) ?> · <?= e($user['role']) ?></span></header><main class="wrap"><h1>Dashboard</h1><p class="muted">Operations overview</p><section class="grid"><article class="card"><div class="number"><?= $counts['rooms'] ?></div><div class="muted">Rooms</div></article><article class="card"><div class="number"><?= $counts['bookings'] ?></div><div class="muted">Bookings</div></article><article class="card"><div class="number"><?= $counts['guests'] ?></div><div class="muted">Guests</div></article></section></main></body></html>
