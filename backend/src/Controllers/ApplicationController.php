<?php

namespace App\Controllers;

use App\Database;
use App\Helpers\Response;
use App\Validation\Validator;

class ApplicationController
{
    /** GET /jobs (admin-protected) — returns ONLY this user's applications */
    public function index(): void
    {
        $uid = (int) ($GLOBALS['auth_user_id'] ?? 0);
        $pdo = Database::connect();

        $jobId = isset($_GET['job_id']) ? (int) $_GET['job_id'] : null;

        if ($jobId) {
            $stmt = $pdo->prepare(
                'SELECT a.*, j.title AS job_title, j.company
                 FROM applications a
                 JOIN jobs j ON j.id = a.job_id
                 WHERE a.user_id = ? AND a.job_id = ?
                 ORDER BY a.created_at DESC'
            );
            $stmt->execute([$uid, $jobId]);
        } else {
            $stmt = $pdo->prepare(
                'SELECT a.*, j.title AS job_title, j.company
                 FROM applications a
                 JOIN jobs j ON j.id = a.job_id
                 WHERE a.user_id = ?
                 ORDER BY a.created_at DESC'
            );
            $stmt->execute([$uid]);
        }

        $applications = $stmt->fetchAll(\PDO::FETCH_ASSOC);
        Response::json(['data' => $applications, 'total' => count($applications)]);
    }

    /** POST /applications (public) — anyone can apply */
    public function store(): void
    {
        $data = $this->getJsonBody();

        $validator = new Validator();
        $valid = $validator->validate($data, [
            'job_id'      => 'required',
            'name'        => 'required|max:255',
            'email'       => 'required|email|max:255',
            'resume_link' => 'required|url|max:500',
            'cover_note'  => 'required|min:20',
        ]);

        if (!$valid) {
            Response::validationError($validator->errors());
        }

        $pdo    = Database::connect();
        $jobId  = (int) $data['job_id'];

        // Find the job owner so applications are attributed to that admin user
        $jobStmt = $pdo->prepare('SELECT id, user_id FROM jobs WHERE id = :id');
        $jobStmt->execute([':id' => $jobId]);
        $job = $jobStmt->fetch();
        if (!$job) {
            Response::notFound('Job not found.');
        }

        $ownerUid = (int) $job['user_id'];

        $stmt = $pdo->prepare(
            'INSERT INTO applications (user_id, job_id, name, email, resume_link, cover_note)
             VALUES (:user_id, :job_id, :name, :email, :resume_link, :cover_note)'
        );

        $stmt->execute([
            ':user_id'     => $ownerUid,
            ':job_id'      => $jobId,
            ':name'        => trim($data['name']),
            ':email'       => trim($data['email']),
            ':resume_link' => trim($data['resume_link']),
            ':cover_note'  => trim($data['cover_note']),
        ]);

        $id   = $pdo->lastInsertId();
        $appQ = $pdo->prepare('SELECT * FROM applications WHERE id = :id');
        $appQ->execute([':id' => $id]);
        Response::created($appQ->fetch());
    }

    private function getJsonBody(): array
    {
        $raw  = file_get_contents('php://input');
        $data = json_decode($raw, true);
        return is_array($data) ? $data : [];
    }
}
