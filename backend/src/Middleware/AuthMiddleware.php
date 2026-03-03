<?php

namespace App\Middleware;

use App\Controllers\AuthController;
use App\Helpers\Response;

class AuthMiddleware
{
    /**
     * Validate the Bearer token in the Authorization header.
     * On failure, sends a 401 JSON response and exits.
     * On success, returns the decoded JWT payload.
     *
     * @return array{user_id:int,email:string,exp:int}
     */
    public static function require(): array
    {
        $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
        if ($header === '') {
            $header = $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
        }

        if (!preg_match('/^Bearer\s+(.+)$/i', $header, $m)) {
            self::unauthorized('Missing authorization token.');
        }

        $payload = AuthController::jwtVerify($m[1]);
        if ($payload === null) {
            self::unauthorized('Invalid or expired token.');
        }

        // Make user_id available globally so controllers can scope queries
        $GLOBALS['auth_user_id'] = (int) $payload['user_id'];

        return $payload;
    }

    private static function unauthorized(string $message): never
    {
        http_response_code(401);
        header('Content-Type: application/json');
        echo json_encode(['message' => $message]);
        exit;
    }
}
