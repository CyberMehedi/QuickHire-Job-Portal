<?php

declare(strict_types=1);

// ── Error output suppression ─────────────────────────────────────────────────
ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);

// ── Load config (also parses backend/.env if present) ───────────────────────
$_config = require dirname(__DIR__) . '/config.php';
if (!defined('JWT_SECRET')) {
    define('JWT_SECRET', $_config['jwt_secret']);
}
unset($_config);

// ── Autoloader ─────────────────────────────────────────────────────────────
spl_autoload_register(function (string $class): void {
    // Namespace prefix: App\ → src/
    $prefix = 'App\\';
    $base   = dirname(__DIR__) . '/src/';

    if (!str_starts_with($class, $prefix)) {
        return;
    }

    $relative = substr($class, strlen($prefix));
    $file     = $base . str_replace('\\', '/', $relative) . '.php';

    if (file_exists($file)) {
        require $file;
    }
});

// ── CORS ────────────────────────────────────────────────────────────────────
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed = ['http://localhost:5173', 'http://127.0.0.1:5173'];

if (in_array($origin, $allowed, true)) {
    header("Access-Control-Allow-Origin: {$origin}");
} else {
    header('Access-Control-Allow-Origin: http://localhost:5173');
}
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Authorization');
header('Access-Control-Allow-Credentials: true');
// Always send JSON content-type (prevents HTML error pages leaking)
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    echo json_encode(['ok' => true]);
    exit;
}

// ── Router ──────────────────────────────────────────────────────────────────
use App\Controllers\JobController;
use App\Controllers\ApplicationController;
use App\Controllers\AuthController;
use App\Controllers\AdminDashboardController;
use App\Middleware\AuthMiddleware;
use App\Helpers\Response;

try {

    $method = $_SERVER['REQUEST_METHOD'];
    $uri    = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    $uri    = rtrim($uri, '/');

    // Strip /api prefix if called via http://localhost:8000/api/...
    if (str_starts_with($uri, '/api')) {
        $uri = substr($uri, 4); // remove /api
    }
    if ($uri === '') {
        $uri = '/';
    }

    // Route matching
    $jobController  = new JobController();
    $appController  = new ApplicationController();
    $authController = new AuthController();

    // ── Health check ─────────────────────────────────────────────────────────
    if ($method === 'GET' && $uri === '/health') {
        Response::json(['ok' => true, 'timestamp' => date('c')]);
        exit;
    }

    // ── Auth routes ─────────────────────────────────────────────────────────────
    if ($method === 'POST' && $uri === '/auth/signup') {
        $authController->signup();
        exit;
    }

    if ($method === 'POST' && $uri === '/auth/login') {
        $authController->login();
        exit;
    }

    if ($method === 'GET' && $uri === '/auth/me') {
        $authController->me();
        exit;
    }

    // GET /jobs  (PUBLIC — used by public job board, no auth)
    if ($method === 'GET' && $uri === '/jobs') {
        $jobController->publicIndex();
        exit;
    }

    // GET /jobs/{id}  (PUBLIC — no auth)
    if ($method === 'GET' && preg_match('#^/jobs/(\d+)$#', $uri, $m)) {
        $jobController->publicShow((int) $m[1]);
        exit;
    }

    // GET /admin/jobs  (PROTECTED — returns only the authenticated user's jobs)
    if ($method === 'GET' && $uri === '/admin/jobs') {
        AuthMiddleware::require();
        $jobController->index();
        exit;
    }

    // GET /admin/jobs/{id}  (PROTECTED — owner only)
    if ($method === 'GET' && preg_match('#^/admin/jobs/(\d+)$#', $uri, $m)) {
        AuthMiddleware::require();
        $jobController->show((int) $m[1]);
        exit;
    }

    // POST /jobs  (protected — creates job owned by current user)
    if ($method === 'POST' && $uri === '/jobs') {
        AuthMiddleware::require();
        $jobController->store();
        exit;
    }

    // DELETE /jobs/{id}  (protected — owner-scoped)
    if ($method === 'DELETE' && preg_match('#^/jobs/(\d+)$#', $uri, $m)) {
        AuthMiddleware::require();
        $jobController->destroy((int) $m[1]);
        exit;
    }

    // GET /applications  (protected)
    if ($method === 'GET' && $uri === '/applications') {
        AuthMiddleware::require();
        $appController->index();
        exit;
    }

    // POST /applications  (public)
    if ($method === 'POST' && $uri === '/applications') {
        $appController->store();
        exit;
    }

    // GET /admin/dashboard  (protected)
    if ($method === 'GET' && $uri === '/admin/dashboard') {
        AuthMiddleware::require();
        (new AdminDashboardController())->index();
        exit;
    }

    // GET /admin/stats  (protected, scoped to current user)
    if ($method === 'GET' && $uri === '/admin/stats') {
        AuthMiddleware::require();
        $uid = (int) ($GLOBALS['auth_user_id'] ?? 0);
        $pdo = App\Database::connect();

        $stJ = $pdo->prepare('SELECT COUNT(*) FROM jobs WHERE user_id = ?');
        $stJ->execute([$uid]);
        $jobsCount = (int) $stJ->fetchColumn();

        $stA = $pdo->prepare('SELECT COUNT(*) FROM applications WHERE user_id = ?');
        $stA->execute([$uid]);
        $appsCount = (int) $stA->fetchColumn();

        $stN = $pdo->prepare('SELECT COUNT(*) FROM applications WHERE user_id = ? AND created_at >= NOW() - INTERVAL 7 DAY');
        $stN->execute([$uid]);
        $newCandidates = (int) $stN->fetchColumn();

        Response::json([
            'data' => [
                'liveJobs'        => $jobsCount,
                'applicants'      => $appsCount,
                'shortlisted'     => $newCandidates,
                'newCandidates7d' => $newCandidates,
            ],
        ]);
        exit;
    }

    // 404 fallback
    Response::notFound('Route not found.');
} catch (\Throwable $e) {
    http_response_code(500);
    echo json_encode([
        'message' => 'Server error',
        'detail'  => $e->getMessage(),
    ]);
    exit;
}
