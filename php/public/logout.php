<?php
declare(strict_types=1);
require dirname(__DIR__) . '/src/auth.php';
session_start();
logout_user();
redirect('/login.php');
