<?php

namespace App\Controllers;

use App\Database;
use App\Helpers\Response;
use App\Validation\Validator;

class JobController
{
    // â”€â”€ PUBLIC: all jobs (no auth, used by public job board) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    public function publicIndex(): void
    {
        $pdo = Database::connect();

        $q        = $_GET['q']        ?? '';
        $category = $_GET['category'] ?? '';
        $location = $_GET['location'] ?? '';
        $sort     = $_GET['sort']     ?? '';
        $featured = $_GET['featured'] ?? '';

        $where  = [];
        $params = [];

        if ($q !== '') {
            $where[]       = '(title LIKE :q OR company LIKE :q2)';
            $params[':q']  = '%' . $q . '%';
            $params[':q2'] = '%' . $q . '%';
        }
        if ($category !== '') {
            $where[]             = 'category = :category';
            $params[':category'] = $category;
        }
        if ($location !== '') {
            $where[]             = 'location LIKE :location';
            $params[':location'] = '%' . $location . '%';
        }
        if ($featured !== '') {
            $where[]             = 'featured = :featured';
            $params[':featured'] = (int) $featured;
        }

        $sql = 'SELECT * FROM jobs';
        if (!empty($where)) {
            $sql .= ' WHERE ' . implode(' AND ', $where);
        }
        $sql .= $sort === 'latest' ? ' ORDER BY created_at DESC' : ' ORDER BY featured DESC, created_at DESC';

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        Response::collection($stmt->fetchAll());
    }

    // â”€â”€ PUBLIC: single job detail â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    public function publicShow(int $id): void
    {
        $pdo  = Database::connect();
        $stmt = $pdo->prepare('SELECT * FROM jobs WHERE id = :id');
        $stmt->execute([':id' => $id]);
        $job = $stmt->fetch();
        if (!$job) {
            Response::notFound('Job not found.');
        }
        Response::success($job);
    }

    // â”€â”€ ADMIN: list ONLY this user's jobs â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    public function index(): void
    {
        $uid = (int) ($GLOBALS['auth_user_id'] ?? 0);
        $pdo = Database::connect();

        $q        = $_GET['q']        ?? '';
        $category = $_GET['category'] ?? '';
        $location = $_GET['location'] ?? '';
        $sort     = $_GET['sort']     ?? '';
        $featured = $_GET['featured'] ?? '';

        $where  = ['user_id = :uid'];
        $params = [':uid' => $uid];

        if ($q !== '') {
            $where[]       = '(title LIKE :q OR company LIKE :q2)';
            $params[':q']  = '%' . $q . '%';
            $params[':q2'] = '%' . $q . '%';
        }
        if ($category !== '') {
            $where[]             = 'category = :category';
            $params[':category'] = $category;
        }
        if ($location !== '') {
            $where[]             = 'location LIKE :location';
            $params[':location'] = '%' . $location . '%';
        }
        if ($featured !== '') {
            $where[]             = 'featured = :featured';
            $params[':featured'] = (int) $featured;
        }

        $sql  = 'SELECT * FROM jobs WHERE ' . implode(' AND ', $where);
        $sql .= $sort === 'latest' ? ' ORDER BY created_at DESC' : ' ORDER BY featured DESC, created_at DESC';

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        Response::collection($stmt->fetchAll());
    }

    // â”€â”€ ADMIN: single job (owner only) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    public function show(int $id): void
    {
        $uid  = (int) ($GLOBALS['auth_user_id'] ?? 0);
        $pdo  = Database::connect();
        $stmt = $pdo->prepare('SELECT * FROM jobs WHERE id = :id AND user_id = :uid');
        $stmt->execute([':id' => $id, ':uid' => $uid]);
        $job  = $stmt->fetch();
        if (!$job) {
            Response::notFound('Job not found.');
        }
        Response::success($job);
    }

    // â”€â”€ ADMIN: create job owned by current user â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    public function store(): void
    {
        $uid  = (int) ($GLOBALS['auth_user_id'] ?? 0);
        $data = $this->getJsonBody();

        $validator = new Validator();
        $valid = $validator->validate($data, [
            'title'       => 'required|max:255',
            'company'     => 'required|max:255',
            'location'    => 'required|max:255',
            'category'    => 'required|max:100',
            'description' => 'required',
            'job_type'    => 'max:50',
        ]);

        if (!$valid) {
            Response::validationError($validator->errors());
        }

        $pdo  = Database::connect();
        $stmt = $pdo->prepare(
            'INSERT INTO jobs (user_id, title, company, location, category, description, job_type, salary, featured, logo_color)
             VALUES (:user_id, :title, :company, :location, :category, :description, :job_type, :salary, :featured, :logo_color)'
        );

        $stmt->execute([
            ':user_id'     => $uid,
            ':title'       => trim($data['title']),
            ':company'     => trim($data['company']),
            ':location'    => trim($data['location']),
            ':category'    => trim($data['category']),
            ':description' => trim($data['description']),
            ':job_type'    => trim($data['job_type']   ?? 'Full Time'),
            ':salary'      => trim($data['salary']     ?? ''),
            ':featured'    => (int) ($data['featured'] ?? 0),
            ':logo_color'  => trim($data['logo_color'] ?? '#4F46E5'),
        ]);

        $id  = $pdo->lastInsertId();
        $job = $pdo->prepare('SELECT * FROM jobs WHERE id = :id');
        $job->execute([':id' => $id]);
        Response::created($job->fetch());
    }

    // â”€â”€ ADMIN: delete job (owner only) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    public function destroy(int $id): void
    {
        $uid  = (int) ($GLOBALS['auth_user_id'] ?? 0);
        $pdo  = Database::connect();
        $stmt = $pdo->prepare('SELECT id FROM jobs WHERE id = :id AND user_id = :uid');
        $stmt->execute([':id' => $id, ':uid' => $uid]);

        if (!$stmt->fetch()) {
            Response::notFound('Job not found.');
        }

        $del = $pdo->prepare('DELETE FROM jobs WHERE id = :id AND user_id = :uid');
        $del->execute([':id' => $id, ':uid' => $uid]);
        Response::success(['message' => 'Job deleted successfully.']);
    }

    private function getJsonBody(): array
    {
        $raw  = file_get_contents('php://input');
        $data = json_decode($raw, true);
        return is_array($data) ? $data : [];
    }
}
