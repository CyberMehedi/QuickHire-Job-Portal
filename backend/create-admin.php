<?php

/**
 * Run once to upsert an admin user:
 *   php backend/create-admin.php
 *
 * Creates (or updates the password of) mehedihasanswe25@gmail.com
 * with password: Admin123!
 */

// Must be run from the workspace root (Associate Software Engineer Task/)
// or adjust __DIR__ paths accordingly.
spl_autoload_register(function (string $class): void {
    $prefix = 'App\\';
    $base   = __DIR__ . '/src/';
    if (!str_starts_with($class, $prefix)) return;
    $file = $base . str_replace('\\', '/', substr($class, strlen($prefix))) . '.php';
    if (file_exists($file)) require $file;
});

use App\Database;

$email    = 'mehedihasanswe25@gmail.com';
$name     = 'Mehedi Hasan';
$password = 'Admin123!';
$hash     = password_hash($password, PASSWORD_BCRYPT);

$pdo = Database::connect();

// Check if user already exists
$stmt = $pdo->prepare('SELECT id FROM users WHERE email = ?');
$stmt->execute([$email]);
$existing = $stmt->fetch(PDO::FETCH_ASSOC);

if ($existing) {
    // Update password
    $upd = $pdo->prepare('UPDATE users SET password_hash = ?, name = ? WHERE email = ?');
    $upd->execute([$hash, $name, $email]);
    echo "Updated password for existing user: {$email}\n";
} else {
    // Insert new user
    $ins = $pdo->prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)');
    $ins->execute([$name, $email, $hash]);
    echo "Created new user: {$email}\n";
}

echo "Done. Login with:\n";
echo "  Email:    {$email}\n";
echo "  Password: {$password}\n";
