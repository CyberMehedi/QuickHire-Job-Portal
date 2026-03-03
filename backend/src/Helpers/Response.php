<?php

namespace App\Helpers;

class Response
{
    public static function json(mixed $data, int $status = 200): void
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        exit;
    }

    public static function success(mixed $data, int $status = 200): void
    {
        self::json(['data' => $data], $status);
    }

    public static function collection(array $data): void
    {
        self::json([
            'data' => $data,
            'meta' => ['count' => count($data)],
        ]);
    }

    public static function created(mixed $data): void
    {
        self::success($data, 201);
    }

    public static function error(string $message, int $status = 400): void
    {
        self::json(['error' => $message], $status);
    }

    public static function validationError(array $errors): void
    {
        self::json(['errors' => $errors], 422);
    }

    public static function notFound(string $message = 'Resource not found'): void
    {
        self::error($message, 404);
    }
}
