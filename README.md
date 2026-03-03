# QuickHire – Full-Stack Job Board

A full-stack job board application built with React + Vite + TypeScript on the frontend and a PHP 8.1 REST API on the backend, connected to a MySQL database via XAMPP. Supports multi-admin accounts with fully isolated data per user.

---

## Project Structure

```
.
├── backend/
│   ├── public/
│   │   └── index.php                  Entry point – router & request handling
│   ├── src/
│   │   ├── Database.php               PDO singleton
│   │   ├── Helpers/
│   │   │   └── Response.php           JSON response helpers
│   │   ├── Middleware/
│   │   │   └── AuthMiddleware.php     JWT verification, sets auth_user_id
│   │   ├── Validation/
│   │   │   └── Validator.php          Field rule engine
│   │   └── Controllers/
│   │       ├── AuthController.php     Login, JWT sign/verify
│   │       ├── JobController.php      Public + admin-scoped job endpoints
│   │       ├── ApplicationController.php
│   │       └── AdminDashboardController.php
│   ├── config.php                     DB credentials
│   ├── migrate.php                    Idempotent schema migrations
│   └── quickhire_full.sql             Full database dump (schema + seed data)
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── layout/                Navbar, Footer
    │   │   ├── ui/                    Button, Input, Badge, ListRow, etc.
    │   │   ├── home/                  Hero, CategoryGrid, FeaturedJobsGrid, LatestJobsList
    │   │   └── jobs/                  JobCard, JobFilters, ApplyForm
    │   ├── pages/
    │   │   ├── LandingPage.tsx
    │   │   ├── JobsPage.tsx
    │   │   ├── JobDetailPage.tsx
    │   │   ├── LoginPage.tsx
    │   │   └── admin/                 AdminPage.tsx + tabs (Jobs, Applications, Dashboard)
    │   ├── hooks/                     useJobs, useFeaturedJobs, useLatestJobs, useJob
    │   ├── lib/
    │   │   └── api.ts                 Typed API client (all fetch calls)
    │   └── types/
    │       └── index.ts               Shared TypeScript types
    ├── tailwind.config.js             Design tokens
    ├── vite.config.ts                 Dev proxy → PHP backend
    └── .env                           VITE_API_BASE_URL
```

---

## Prerequisites

| Tool | Version |
|------|---------|
| Node.js | 18+ |
| npm | 9+ |
| PHP | 8.1+ |
| MySQL | 8.0+ (via XAMPP recommended) |

---

## Local Setup

### 1. Clone the repository

```bash
git clone <repo-url>
cd "Associate Software Engineer Task"
```

### 2. Database

Start XAMPP (Apache + MySQL) then import the full schema and seed data:

**Option A – phpMyAdmin**
1. Open `http://localhost/phpmyadmin`
2. Create a new database named `quickhire_full`
3. Import `backend/quickhire_full.sql`

**Option B – MySQL CLI (XAMPP)**
```bash
# Windows (XAMPP)
"C:\xampp\mysql\bin\mysql.exe" -u root quickhire_full < backend/quickhire_full.sql
```

This creates all tables (`users`, `jobs`, `applications`, `job_views`, `schedules`, `messages`) and inserts sample data including two admin accounts.

**Run migrations** (safe to run any time – all steps are idempotent):
```bash
php backend/migrate.php
```

### 3. Backend (PHP)

> **Important:** The server must be bound to `127.0.0.1` (IPv4), not `localhost`, to work with the Vite proxy.

```bash
php -S 127.0.0.1:8000 -t backend/public
```

The API is now available at `http://127.0.0.1:8000/api`.

### 4. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

The app starts at `http://localhost:5173`.

> The Vite dev server proxies all `/api/*` requests to `http://127.0.0.1:8000`, so no CORS issues and no IPv4/IPv6 mismatch.

---

## Environment Variables

### Frontend — `frontend/.env`

| Variable | Value | Description |
|----------|-------|-------------|
| `VITE_API_BASE_URL` | `/api` | Base path for all API calls. The Vite proxy rewrites this to the PHP backend. Do **not** change to an absolute URL unless deploying without the proxy. |

```env
VITE_API_BASE_URL=/api
```

### Backend — `backend/config.php`

The backend reads credentials directly from `config.php` (no `.env` file needed for local dev):

| Key | Default | Description |
|-----|---------|-------------|
| `db_host` | `127.0.0.1` | MySQL host — use `127.0.0.1`, not `localhost` |
| `db_port` | `3306` | MySQL port |
| `db_name` | `quickhire_full` | Database name |
| `db_user` | `root` | MySQL username |
| `db_password` | _(empty)_ | MySQL password (XAMPP default is empty) |
| `jwt_secret` | `changeme_secret` | Secret key used to sign JWT tokens — **change this in production** |

---

## Admin Accounts

Two admin accounts are included in the seed data:

| Email | Password | Notes |
|-------|----------|-------|
| `admin@quickhire.com` | `Admin123!` | Seeded with sample jobs |
| `mehedihasanswe25@gmail.com` | `Admin123!` | Second account for testing isolation |

Each admin account sees **only its own** jobs, applications, and dashboard statistics.

> To register additional admin accounts, POST to `/api/auth/register` or insert a row directly into the `users` table with a bcrypt-hashed password.

---

## API Reference

All endpoints are prefixed with `/api`.

### Auth

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/auth/login` | — | Returns a JWT token |
| POST | `/auth/register` | — | Creates a new admin account |

### Public (no auth required)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/jobs` | List all jobs (supports `?q=`, `?category=`, `?location=`, `?sort=latest`, `?featured=1`) |
| GET | `/jobs/{id}` | Single job detail |
| POST | `/applications` | Submit a job application |
| GET | `/health` | Server health check |

### Admin (JWT required — `Authorization: Bearer <token>`)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/admin/jobs` | List **this user's** jobs only |
| GET | `/admin/jobs/{id}` | Single job (owner only) |
| POST | `/jobs` | Create a new job |
| DELETE | `/jobs/{id}` | Delete a job (owner only) |
| GET | `/applications` | List **this user's** applications |
| GET | `/admin/dashboard` | Full dashboard data (scoped to user) |
| GET | `/admin/stats` | Quick stats card counts (scoped to user) |

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page — hero, categories, featured jobs, latest jobs |
| `/jobs` | Jobs listing with search and filters |
| `/jobs/:id` | Job detail + Apply Now form |
| `/login` | Admin login |
| `/admin` | Admin dashboard — jobs, applications, statistics |

---

## Build for Production

```bash
cd frontend
npm run build
# Output: frontend/dist/
```

Deploy `frontend/dist/` to any static host and point the PHP backend behind a web server (Apache/Nginx) with the same domain so the `/api` prefix routes correctly.

---

## Design Tokens

| Token | Value |
|-------|-------|
| Primary | `#4640DE` |
| Dark text | `#25324B` |
| Muted | `#515B6F` |
| Subtle | `#7C8493` |
| Background | `#F8F8FD` |
| Border | `#D6DDEB` |
| Footer bg | `#202430` |

Font: **Inter** (Google Fonts).
## License

MIT
