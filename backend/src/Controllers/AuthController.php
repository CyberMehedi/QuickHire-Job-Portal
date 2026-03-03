<?php

namespace App\Controllers;

use App\Database;
use App\Helpers\Response;

class AuthController
{
    // ── Helpers ────────────────────────────────────────────────────────────────

    private static function jwtSign(array $payload): string
    {
        $secret = defined('JWT_SECRET') ? JWT_SECRET : 'changeme_secret_key';

        $header  = self::base64url(json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
        $payload = self::base64url(json_encode($payload));
        $sig     = self::base64url(hash_hmac('sha256', "$header.$payload", $secret, true));

        return "$header.$payload.$sig";
    }

    public static function jwtVerify(string $token): ?array
    {
        $secret = defined('JWT_SECRET') ? JWT_SECRET : 'changeme_secret_key';

        $parts = explode('.', $token);
        if (count($parts) !== 3) {
            return null;
        }

        [$header, $payload, $sig] = $parts;

        $expected = self::base64url(hash_hmac('sha256', "$header.$payload", $secret, true));
        if (!hash_equals($expected, $sig)) {
            return null;
        }

        $data = json_decode(self::base64urlDecode($payload), true);
        if (!$data || (isset($data['exp']) && $data['exp'] < time())) {
            return null;
        }

        return $data;
    }

    private static function base64url(string $data): string
    {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }

    private static function base64urlDecode(string $data): string
    {
        return base64_decode(strtr($data, '-_', '+/') . str_repeat('=', 3 - (3 + strlen($data)) % 4));
    }

    // ── Actions ────────────────────────────────────────────────────────────────

    public function signup(): void
    {
        $body = json_decode(file_get_contents('php://input'), true) ?? [];

        $name     = trim($body['name']     ?? '');
        $email    = trim($body['email']    ?? '');
        $password = trim($body['password'] ?? '');

        $errors = [];
        if ($name === '')                          $errors['name']     = 'Name is required.';
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Valid email is required.';
        if (strlen($password) < 6)                 $errors['password'] = 'Password must be at least 6 characters.';

        if (!empty($errors)) {
            Response::validationError($errors);
            return;
        }

        $pdo = Database::connect();

        // Check duplicate email
        $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ?');
        $stmt->execute([$email]);
        if ($stmt->fetch()) {
            Response::validationError(['email' => 'Email is already registered.']);
            return;
        }

        $hash = password_hash($password, PASSWORD_BCRYPT);
        $stmt = $pdo->prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)');
        $stmt->execute([$name, $email, $hash]);

        $userId = (int) $pdo->lastInsertId();
        $token  = self::jwtSign(['user_id' => $userId, 'email' => $email, 'exp' => time() + 86400 * 7]);

        Response::json([
            'token' => $token,
            'user'  => ['id' => $userId, 'name' => $name, 'email' => $email],
        ], 201);
    }

    public function login(): void
    {
        $body = json_decode(file_get_contents('php://input'), true) ?? [];

        $email    = trim($body['email']    ?? '');
        $password = trim($body['password'] ?? '');

        if ($email === '' || $password === '') {
            Response::validationError(['credentials' => 'Email and password are required.']);
            return;
        }

        $pdo  = Database::connect();
        $stmt = $pdo->prepare('SELECT id, name, email, password_hash FROM users WHERE email = ?');
        $stmt->execute([$email]);
        $user = $stmt->fetch(\PDO::FETCH_ASSOC);

        if (!$user || !password_verify($password, $user['password_hash'])) {
            Response::json(['message' => 'Invalid credentials.'], 401);
            return;
        }

        $token = self::jwtSign([
            'user_id' => (int) $user['id'],
            'email'   => $user['email'],
            'exp'     => time() + 86400 * 7,
        ]);

        Response::json([
            'token' => $token,
            'user'  => ['id' => (int) $user['id'], 'name' => $user['name'], 'email' => $user['email']],
        ]);
    }

    public function me(): void
    {
        $payload = \App\Middleware\AuthMiddleware::require();

        $pdo  = Database::connect();
        $stmt = $pdo->prepare('SELECT id, name, email, created_at FROM users WHERE id = ?');
        $stmt->execute([$payload['user_id']]);
        $user = $stmt->fetch(\PDO::FETCH_ASSOC);

        if (!$user) {
            Response::json(['message' => 'User not found.'], 404);
            return;
        }

        Response::json(['user' => $user]);
    }
}
