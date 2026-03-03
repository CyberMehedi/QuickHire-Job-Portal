<?php

namespace App\Controllers;

use App\Database;
use App\Helpers\Response;

class AdminDashboardController
{
    public function index(): void
    {
        try {
            $from  = $_GET['from']  ?? date('Y-m-d', strtotime('monday this week'));
            $to    = $_GET['to']    ?? date('Y-m-d', strtotime('sunday this week'));
            $group = $_GET['group'] ?? 'week';

            // Clamp dates
            if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $from)) $from = date('Y-m-d', strtotime('monday this week'));
            if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $to))   $to   = date('Y-m-d', strtotime('sunday this week'));

            $uid = (int) ($GLOBALS['auth_user_id'] ?? 0);
            $pdo = Database::connect();

            // ── Banner cards ─────────────────────────────────────────────────────
            $stmtNC = $pdo->prepare('SELECT COUNT(*) FROM applications WHERE status = "new" AND user_id = :uid AND DATE(created_at) BETWEEN :f AND :t');
            $stmtNC->execute([':uid' => $uid, ':f' => $from, ':t' => $to]);
            $newCandidates = (int)$stmtNC->fetchColumn();

            $stmtST = $pdo->prepare('SELECT COUNT(*) FROM schedules WHERE scheduled_date = CURDATE()');
            $stmtST->execute();
            $scheduleToday = (int)$stmtST->fetchColumn();

            $stmtMR = $pdo->prepare('SELECT COUNT(*) FROM messages WHERE DATE(created_at) BETWEEN :f AND :t');
            $stmtMR->execute([':f' => $from, ':t' => $to]);
            $messagesReceived = (int)$stmtMR->fetchColumn();

            // ── Job statistics chart ─────────────────────────────────────────────
            [$labels, $views, $applied] = $this->buildChartData($pdo, $uid, $from, $to, $group);

            // ── Job Open ─────────────────────────────────────────────────────────
            $stmtJO = $pdo->prepare('SELECT COUNT(*) FROM jobs WHERE user_id = :uid AND DATE(created_at) BETWEEN :f AND :t');
            $stmtJO->execute([':uid' => $uid, ':f' => $from, ':t' => $to]);
            $jobOpenCount = (int)$stmtJO->fetchColumn();

            $stmtJL = $pdo->prepare('SELECT id, title, company, job_type, logo_color FROM jobs WHERE user_id = :uid ORDER BY created_at DESC LIMIT 3');
            $stmtJL->execute([':uid' => $uid]);
            $jobLatest = $stmtJL->fetchAll(\PDO::FETCH_ASSOC);

            // ── Applicants summary ───────────────────────────────────────────────
            $stmtAT = $pdo->prepare('SELECT COUNT(*) FROM applications WHERE user_id = :uid AND DATE(created_at) BETWEEN :f AND :t');
            $stmtAT->execute([':uid' => $uid, ':f' => $from, ':t' => $to]);
            $applicantsTotal = (int)$stmtAT->fetchColumn();

            $stmtBT = $pdo->prepare(
                'SELECT j.job_type AS type, COUNT(a.id) AS count
             FROM applications a
             JOIN jobs j ON a.job_id = j.id
             WHERE a.user_id = :uid AND DATE(a.created_at) BETWEEN :f AND :t
             GROUP BY j.job_type
             ORDER BY count DESC'
            );
            $stmtBT->execute([':uid' => $uid, ':f' => $from, ':t' => $to]);
            $byType = $stmtBT->fetchAll(\PDO::FETCH_ASSOC);
            // Cast count to int
            $byType = array_map(fn($r) => ['type' => $r['type'], 'count' => (int)$r['count']], $byType);

            Response::json([
                'data' => [
                    'cards' => [
                        'newCandidates'    => $newCandidates,
                        'scheduleToday'    => $scheduleToday,
                        'messagesReceived' => $messagesReceived,
                    ],
                    'jobStatistics' => [
                        'group'   => $group,
                        'labels'  => $labels,
                        'views'   => $views,
                        'applied' => $applied,
                    ],
                    'jobOpen' => [
                        'count'  => $jobOpenCount,
                        'latest' => $jobLatest,
                    ],
                    'applicantsSummary' => [
                        'total'  => $applicantsTotal,
                        'byType' => $byType,
                    ],
                ],
            ]);
        } catch (\Throwable $e) {
            http_response_code(500);
            header('Content-Type: application/json; charset=utf-8');
            echo json_encode([
                'message' => 'Dashboard error: ' . $e->getMessage(),
            ]);
            exit;
        }
    }

    /** Build chart series based on group=week|month|year */
    private function buildChartData(\PDO $pdo, int $uid, string $from, string $to, string $group): array
    {
        $labels  = [];
        $views   = [];
        $applied = [];

        if ($group === 'week') {
            // Always show Mon–Sun of the week containing $from
            $monday = strtotime('monday this week', strtotime($from));
            $dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            for ($d = 0; $d < 7; $d++) {
                $date     = date('Y-m-d', $monday + $d * 86400);
                $labels[] = $dayNames[$d];

                $sV = $pdo->prepare('SELECT COUNT(*) FROM job_views WHERE DATE(viewed_at) = :dt');
                $sV->execute([':dt' => $date]);
                $views[] = (int)$sV->fetchColumn();

                $sA = $pdo->prepare('SELECT COUNT(*) FROM applications WHERE user_id = :uid AND DATE(created_at) = :dt');
                $sA->execute([':uid' => $uid, ':dt' => $date]);
                $applied[] = (int)$sA->fetchColumn();
            }
        } elseif ($group === 'month') {
            // 4 weeks within the month containing $from
            $year  = (int)date('Y', strtotime($from));
            $month = (int)date('m', strtotime($from));
            $daysInMonth = cal_days_in_month(CAL_GREGORIAN, $month, $year);
            $weekStarts = [1, 8, 15, 22];
            foreach ($weekStarts as $i => $startDay) {
                $endDay   = min($startDay + 6, $daysInMonth);
                $wFrom    = sprintf('%04d-%02d-%02d', $year, $month, $startDay);
                $wTo      = sprintf('%04d-%02d-%02d', $year, $month, $endDay);
                $labels[] = 'Week ' . ($i + 1);

                $sV = $pdo->prepare('SELECT COUNT(*) FROM job_views WHERE DATE(viewed_at) BETWEEN :f AND :t');
                $sV->execute([':f' => $wFrom, ':t' => $wTo]);
                $views[] = (int)$sV->fetchColumn();

                $sA = $pdo->prepare('SELECT COUNT(*) FROM applications WHERE user_id = :uid AND DATE(created_at) BETWEEN :f AND :t');
                $sA->execute([':uid' => $uid, ':f' => $wFrom, ':t' => $wTo]);
                $applied[] = (int)$sA->fetchColumn();
            }
        } else {
            // year: Jan–Dec
            $year = (int)date('Y', strtotime($from));
            $monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            for ($m = 1; $m <= 12; $m++) {
                $mFrom    = sprintf('%04d-%02d-01', $year, $m);
                $mTo      = sprintf('%04d-%02d-%02d', $year, $m, cal_days_in_month(CAL_GREGORIAN, $m, $year));
                $labels[] = $monthNames[$m - 1];

                $sV = $pdo->prepare('SELECT COUNT(*) FROM job_views WHERE DATE(viewed_at) BETWEEN :f AND :t');
                $sV->execute([':f' => $mFrom, ':t' => $mTo]);
                $views[] = (int)$sV->fetchColumn();

                $sA = $pdo->prepare('SELECT COUNT(*) FROM applications WHERE user_id = :uid AND DATE(created_at) BETWEEN :f AND :t');
                $sA->execute([':uid' => $uid, ':f' => $mFrom, ':t' => $mTo]);
                $applied[] = (int)$sA->fetchColumn();
            }
        }

        return [$labels, $views, $applied];
    }
}
