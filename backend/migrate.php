<?php

/**
 * Run once to add missing tables/columns to the live quickhire database.
 *   php backend/migrate.php
 */
spl_autoload_register(function (string $class): void {
    $prefix = 'App\\';
    $base   = __DIR__ . '/src/';
    if (!str_starts_with($class, $prefix)) return;
    $file = $base . str_replace('\\', '/', substr($class, strlen($prefix))) . '.php';
    if (file_exists($file)) require $file;
});

use App\Database;

$pdo = Database::connect();

// ── 1. user_id column on jobs ─────────────────────────────────────────────
$hasJobUid = $pdo->query("SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'jobs' AND COLUMN_NAME = 'user_id'")->fetchColumn();
if (!$hasJobUid) {
    $pdo->exec("ALTER TABLE `jobs` ADD COLUMN `user_id` INT NOT NULL DEFAULT 0 AFTER `id`");
    // Backfill: assign all existing jobs to the first admin user
    $pdo->exec("UPDATE `jobs` SET `user_id` = COALESCE((SELECT `id` FROM `users` ORDER BY `id` LIMIT 1), 1) WHERE `user_id` = 0");
    $pdo->exec("ALTER TABLE `jobs` MODIFY COLUMN `user_id` INT NOT NULL");
    echo "OK: Added user_id to jobs and backfilled\n";
} else {
    echo "OK: jobs.user_id already exists\n";
}

// ── 2. user_id column on applications ────────────────────────────────────
$hasAppUid = $pdo->query("SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'applications' AND COLUMN_NAME = 'user_id'")->fetchColumn();
if (!$hasAppUid) {
    $pdo->exec("ALTER TABLE `applications` ADD COLUMN `user_id` INT NOT NULL DEFAULT 0 AFTER `id`");
    // Backfill: inherit user_id from the job owner
    $pdo->exec("UPDATE `applications` a JOIN `jobs` j ON j.id = a.job_id SET a.user_id = j.user_id WHERE a.user_id = 0");
    $pdo->exec("ALTER TABLE `applications` MODIFY COLUMN `user_id` INT NOT NULL");
    echo "OK: Added user_id to applications and backfilled\n";
} else {
    echo "OK: applications.user_id already exists\n";
}

// ── 3. Add indexes if they don't exist ────────────────────────────────────
foreach (
    [
        "ALTER TABLE `jobs` ADD INDEX `idx_jobs_user_id` (`user_id`)" => ['jobs', 'idx_jobs_user_id'],
        "ALTER TABLE `applications` ADD INDEX `idx_apps_user_id` (`user_id`)" => ['applications', 'idx_apps_user_id'],
    ] as $sql => [$tbl, $idx]
) {
    $exists = $pdo->query("SELECT COUNT(*) FROM INFORMATION_SCHEMA.STATISTICS
        WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = '$tbl' AND INDEX_NAME = '$idx'")->fetchColumn();
    if (!$exists) {
        try {
            $pdo->exec($sql);
            echo "OK: Added index $idx\n";
        } catch (\Throwable $e) {
            echo "ERR index $idx: " . $e->getMessage() . "\n";
        }
    } else {
        echo "OK: index $idx already exists\n";
    }
}

// ── 4. status column on applications ─────────────────────────────────────
$col = $pdo->query("SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'applications' AND COLUMN_NAME = 'status'")->fetchColumn();
if (!$col) {
    $pdo->exec("ALTER TABLE `applications` ADD COLUMN `status` VARCHAR(50) NOT NULL DEFAULT 'new'");
    echo "OK: Added status column to applications\n";
} else {
    echo "OK: status column already exists\n";
}

$steps = [
    // job_views table
    "CREATE TABLE IF NOT EXISTS `job_views` (
        `id` INT NOT NULL AUTO_INCREMENT,
        `job_id` INT DEFAULT NULL,
        `viewed_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (`id`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

    // 3. schedules table
    "CREATE TABLE IF NOT EXISTS `schedules` (
        `id` INT NOT NULL AUTO_INCREMENT,
        `title` VARCHAR(255) NOT NULL,
        `scheduled_date` DATE NOT NULL,
        `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (`id`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

    // 4. messages table
    "CREATE TABLE IF NOT EXISTS `messages` (
        `id` INT NOT NULL AUTO_INCREMENT,
        `sender_name` VARCHAR(255) NOT NULL,
        `body` TEXT NOT NULL,
        `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (`id`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

    // 5. Sample job_views
    "INSERT IGNORE INTO `job_views` (`job_id`, `viewed_at`) VALUES
        (1, NOW() - INTERVAL 0 DAY), (1, NOW() - INTERVAL 1 DAY),
        (2, NOW() - INTERVAL 1 DAY), (3, NOW() - INTERVAL 2 DAY),
        (4, NOW() - INTERVAL 2 DAY), (5, NOW() - INTERVAL 3 DAY)",

    // 6. Sample schedules (today)
    "INSERT IGNORE INTO `schedules` (`title`, `scheduled_date`) VALUES
        ('Interview – Alice Johnson', CURDATE()),
        ('Interview – Bob Martinez',  CURDATE())",

    // 7. Sample messages
    "INSERT IGNORE INTO `messages` (`sender_name`, `body`, `created_at`) VALUES
        ('Alice Johnson', 'Looking forward to the interview!', NOW() - INTERVAL 1 DAY),
        ('Bob Martinez',  'Please confirm the meeting time.',  NOW() - INTERVAL 2 DAY)",
];

foreach ($steps as $sql) {
    try {
        $pdo->exec($sql);
        echo "OK: " . substr(trim($sql), 0, 60) . "...\n";
    } catch (\Throwable $e) {
        echo "ERR: " . $e->getMessage() . "\n  SQL: " . substr(trim($sql), 0, 80) . "\n";
    }
}

echo "\nMigration complete.\n";
