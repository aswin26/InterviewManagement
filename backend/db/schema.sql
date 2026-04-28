CREATE DATABASE IF NOT EXISTS interview_management;
USE interview_management;

CREATE TABLE IF NOT EXISTS jobs (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(255) NOT NULL,
    description TEXT,
    department  VARCHAR(100),
    status      ENUM('open','closed','on_hold') NOT NULL DEFAULT 'open',
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS candidates (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    email       VARCHAR(255) NOT NULL UNIQUE,
    phone       VARCHAR(30),
    resume_link VARCHAR(500),
    job_id      INT UNSIGNED,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS interviews (
    id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    candidate_id     INT UNSIGNED NOT NULL,
    job_id           INT UNSIGNED NOT NULL,
    scheduled_at     DATETIME NOT NULL,
    interviewer_name VARCHAR(255) NOT NULL,
    type             ENUM('phone','video','onsite') NOT NULL,
    status           ENUM('scheduled','completed','cancelled') NOT NULL DEFAULT 'scheduled',
    notes            TEXT,
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS feedback (
    id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    interview_id   INT UNSIGNED NOT NULL,
    rating         TINYINT UNSIGNED NOT NULL,
    notes          TEXT,
    recommendation ENUM('hire','no_hire','hold') NOT NULL,
    submitted_by   VARCHAR(255),
    created_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (interview_id) REFERENCES interviews(id) ON DELETE CASCADE
);
