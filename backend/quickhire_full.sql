-- =============================================================
-- QuickHire – Full Database Setup
-- Import this file in phpMyAdmin or via MySQL CLI
-- =============================================================
SET NAMES utf8mb4;
SET foreign_key_checks = 0;
-- ── Create & select database ──────────────────────────────────
CREATE DATABASE IF NOT EXISTS quickhire_full CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE quickhire_full;
-- ── Drop tables (safe re-import) ──────────────────────────────
DROP TABLE IF EXISTS job_views;
DROP TABLE IF EXISTS schedules;
DROP TABLE IF EXISTS messages;
DROP TABLE IF EXISTS applications;
DROP TABLE IF EXISTS jobs;
DROP TABLE IF EXISTS users;
-- ── Tables ───────────────────────────────────────────────────
CREATE TABLE users (
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_users_email (email)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;
CREATE TABLE jobs (
    id INT NOT NULL AUTO_INCREMENT,
    user_id INT NOT NULL DEFAULT 1,
    title VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    job_type VARCHAR(50) NOT NULL DEFAULT 'Full Time',
    salary VARCHAR(100) DEFAULT NULL,
    featured TINYINT(1) NOT NULL DEFAULT 0,
    logo_color VARCHAR(20) DEFAULT '#4F46E5',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_jobs_user_id (user_id),
    CONSTRAINT fk_jobs_user FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;
CREATE TABLE applications (
    id INT NOT NULL AUTO_INCREMENT,
    user_id INT NOT NULL DEFAULT 1,
    job_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    resume_link VARCHAR(500) NOT NULL,
    cover_note TEXT NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'new',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_apps_user_id (user_id),
    CONSTRAINT fk_application_job FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;
CREATE TABLE job_views (
    id INT NOT NULL AUTO_INCREMENT,
    job_id INT DEFAULT NULL,
    viewed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;
CREATE TABLE schedules (
    id INT NOT NULL AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    scheduled_date DATE NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;
CREATE TABLE messages (
    id INT NOT NULL AUTO_INCREMENT,
    sender_name VARCHAR(255) NOT NULL,
    body TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;
-- ── Admin users ───────────────────────────────────────────────
-- Login: admin@quickhire.com  /  Admin123!
INSERT INTO users (name, email, password_hash)
VALUES (
        'Admin User',
        'admin@quickhire.com',
        '$2y$12$s3t.n1VZCHXSv6ClF62w6OAgUv0E1HNHAOo0HqsuUBziq3D60ER/G'
    );
-- Login: mehedihasanswe25@gmail.com  /  Admin123!
INSERT INTO users (name, email, password_hash)
VALUES (
        'Mehedi Hasan',
        'mehedihasanswe25@gmail.com',
        '$2y$12$s3t.n1VZCHXSv6ClF62w6OAgUv0E1HNHAOo0HqsuUBziq3D60ER/G'
    );
-- ── Sample jobs ───────────────────────────────────────────────
INSERT INTO jobs (
        title,
        company,
        location,
        category,
        description,
        job_type,
        salary,
        featured,
        logo_color
    )
VALUES (
        'Visual Designer',
        'Twitter',
        'New York, USA',
        'Design',
        'We are looking for a talented Visual Designer to join our growing team. You will work closely with product and engineering to craft beautiful interfaces that delight millions of users. Proficiency in Figma and strong typography skills required.',
        'Full Time',
        '$80k–$100k',
        1,
        '#1DA1F2'
    ),
    (
        'Product Designer',
        'Dribbble',
        'Remote',
        'Design',
        'Dribbble is seeking a Product Designer to help shape the future of our platform. You will own end-to-end design of key product features, from discovery and ideation to high-fidelity specs and developer handoff.',
        'Full Time',
        '$90k–$120k',
        1,
        '#EA4C89'
    ),
    (
        'Jr. UX Designer',
        'Pinterest',
        'Los Angeles, USA',
        'Design',
        'Join Pinterest as a Jr. UX Designer and help us craft intuitive, delightful experiences for our global user base. You will conduct user research, build wireframes, and iterate based on real feedback.',
        'Full Time',
        '$65k–$80k',
        1,
        '#E60023'
    ),
    (
        'Marketing Coordinator',
        'Nomad',
        'Paris, FR',
        'Marketing',
        'We are hiring a Marketing Coordinator to support campaigns across digital channels. Responsibilities include content scheduling, analytics reporting, and coordinating with creative teams.',
        'Full Time',
        '$55k–$70k',
        1,
        '#6C63FF'
    ),
    (
        'Brand Strategist',
        'Maze',
        'Toronto, CA',
        'Marketing',
        'Maze is looking for a Brand Strategist to define and evolve our brand identity. You will develop messaging frameworks, conduct competitive analysis, and partner with design to ensure consistent expression.',
        'Full Time',
        '$75k–$95k',
        1,
        '#FF6B35'
    ),
    (
        'Finance Manager',
        'FundHouse',
        'Chicago, USA',
        'Finance',
        'FundHouse seeks a Finance Manager to oversee financial planning and analysis. You will manage budgeting cycles, build financial models, and present insights to leadership.',
        'Full Time',
        '$95k–$125k',
        1,
        '#10B981'
    ),
    (
        'Senior Accountant',
        'Kraken',
        'Austin, USA',
        'Finance',
        'Join Kraken as a Senior Accountant responsible for month-end close, reconciliations, and compliance reporting in a fast-growing crypto finance environment.',
        'Full Time',
        '$85k–$110k',
        1,
        '#5E2BFF'
    ),
    (
        'Frontend Engineer',
        'Stripe',
        'San Francisco, USA',
        'Technology',
        'Stripe is looking for a Frontend Engineer to build and maintain our developer dashboard. You will work in React and TypeScript delivering high-performance, accessible UIs used by millions of developers worldwide.',
        'Full Time',
        '$130k–$170k',
        1,
        '#635BFF'
    ),
    (
        'Backend Engineer',
        'Shopify',
        'Ottawa, CA',
        'Technology',
        'Join Shopify as a Backend Engineer and help scale our Commerce Platform. You will design and implement APIs, optimize database performance, and contribute to our microservices architecture.',
        'Full Time',
        '$120k–$160k',
        1,
        '#96BF48'
    ),
    (
        'HR Business Partner',
        'Notion',
        'New York, USA',
        'Human Resource',
        'Notion is hiring an HR Business Partner to support our product and engineering teams. You will drive talent initiatives, manage performance cycles, and act as a trusted advisor to managers.',
        'Full Time',
        '$100k–$130k',
        1,
        '#000000'
    ),
    (
        'Sales Development Rep',
        'HubSpot',
        'Boston, USA',
        'Sales',
        'HubSpot is looking for enthusiastic SDRs to grow our pipeline. You will prospect into mid-market accounts, qualify leads, and set meetings for our account executives.',
        'Full Time',
        '$50k–$65k + OTE',
        0,
        '#FF7A59'
    ),
    (
        'Business Analyst',
        'Adobe',
        'Seattle, USA',
        'Business',
        'Adobe seeks a Business Analyst to bridge business needs with technical solutions. You will gather requirements, document workflows, and partner with engineering to deliver scalable features.',
        'Full Time',
        '$85k–$105k',
        0,
        '#FF0000'
    );
-- ── Sample applications ───────────────────────────────────────
INSERT INTO applications (
        job_id,
        name,
        email,
        resume_link,
        cover_note,
        status
    )
VALUES (
        1,
        'Alice Johnson',
        'alice@example.com',
        'https://example.com/resume/alice',
        'I am passionate about UX and have 3 years of visual design experience.',
        'new'
    ),
    (
        1,
        'Bob Martinez',
        'bob@example.com',
        'https://example.com/resume/bob',
        'Long-time Twitter user excited to shape its visual identity.',
        'new'
    ),
    (
        2,
        'Carol White',
        'carol@example.com',
        'https://example.com/resume/carol',
        'Product design is my craft — Dribbble has been my inspiration for years.',
        'reviewed'
    ),
    (
        3,
        'David Park',
        'david@example.com',
        'https://example.com/resume/david',
        'Eager to grow as a junior UX designer under the Pinterest design team.',
        'new'
    ),
    (
        5,
        'Emma Chen',
        'emma@example.com',
        'https://example.com/resume/emma',
        'Brand strategy at Maze aligns perfectly with my marketing background.',
        'shortlisted'
    ),
    (
        8,
        'Frank Rivera',
        'frank@example.com',
        'https://example.com/resume/frank',
        'Stripe is building the future of payments and I want to help build the frontend.',
        'new'
    );
-- ── Sample job views ─────────────────────────────────────────
INSERT INTO job_views (job_id, viewed_at)
VALUES (1, NOW() - INTERVAL 0 DAY),
    (1, NOW() - INTERVAL 1 DAY),
    (2, NOW() - INTERVAL 1 DAY),
    (3, NOW() - INTERVAL 2 DAY),
    (4, NOW() - INTERVAL 2 DAY),
    (5, NOW() - INTERVAL 3 DAY),
    (6, NOW() - INTERVAL 4 DAY),
    (7, NOW() - INTERVAL 5 DAY);
-- ── Sample schedules ─────────────────────────────────────────
INSERT INTO schedules (title, scheduled_date)
VALUES ('Interview – Alice Johnson', CURDATE()),
    ('Interview – Bob Martinez', CURDATE()),
    (
        'Review – Frank Rivera',
        DATE_ADD(CURDATE(), INTERVAL 2 DAY)
    );
-- ── Sample messages ──────────────────────────────────────────
INSERT INTO messages (sender_name, body, created_at)
VALUES (
        'Alice Johnson',
        'Looking forward to the interview!',
        NOW() - INTERVAL 1 DAY
    ),
    (
        'Bob Martinez',
        'Please confirm the meeting time.',
        NOW() - INTERVAL 2 DAY
    ),
    (
        'Carol White',
        'I have attached my portfolio.',
        NOW() - INTERVAL 3 DAY
    );
SET foreign_key_checks = 1;