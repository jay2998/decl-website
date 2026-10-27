-- ── Contact Messages ──
CREATE TABLE IF NOT EXISTS contact_messages (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100)  NOT NULL,
  email      VARCHAR(100)  NOT NULL,
  phone      VARCHAR(30)   DEFAULT NULL,
  subject    VARCHAR(200)  DEFAULT NULL,
  message    TEXT          NOT NULL,
  is_read    BOOLEAN       DEFAULT FALSE,
  created_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Newsletter Subscribers ──
CREATE TABLE IF NOT EXISTS subscribers (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  email      VARCHAR(100)  NOT NULL UNIQUE,
  is_active  BOOLEAN       DEFAULT TRUE,
  created_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Testimonials ──
CREATE TABLE IF NOT EXISTS testimonials (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(100)  NOT NULL,
  role         VARCHAR(100)  DEFAULT NULL,
  organization VARCHAR(200)  DEFAULT NULL,
  location     VARCHAR(100)  DEFAULT NULL,
  quote        TEXT          NOT NULL,
  avatar       VARCHAR(255)  DEFAULT NULL,
  rating       TINYINT       DEFAULT 5,
  is_active    BOOLEAN       DEFAULT TRUE,
  sort_order   INT           DEFAULT 0,
  created_at   TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Projects / Portfolio ──
CREATE TABLE IF NOT EXISTS projects (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(200)  NOT NULL,
  category    VARCHAR(100)  DEFAULT NULL,
  location    VARCHAR(100)  DEFAULT NULL,
  description TEXT          DEFAULT NULL,
  image       VARCHAR(255)  DEFAULT NULL,
  is_featured BOOLEAN       DEFAULT FALSE,
  is_active   BOOLEAN       DEFAULT TRUE,
  sort_order  INT           DEFAULT 0,
  created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Team Members ──
CREATE TABLE IF NOT EXISTS team_members (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  role        VARCHAR(100)  DEFAULT NULL,
  description TEXT          DEFAULT NULL,
  image       VARCHAR(255)  DEFAULT NULL,
  sort_order  INT           DEFAULT 0,
  is_active   BOOLEAN       DEFAULT TRUE,
  created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Admin Users ──
CREATE TABLE IF NOT EXISTS admin_users (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  username   VARCHAR(50)   NOT NULL UNIQUE,
  password   VARCHAR(255)  NOT NULL,
  email      VARCHAR(100)  DEFAULT NULL,
  created_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ──────────────────────────────────────────────
--  SEED DATA
-- ──────────────────────────────────────────────
--  Only the admin account is seeded.
--  No demo projects or testimonials are inserted: DECL has not yet
--  announced completed work, and placeholder rows would surface in the
--  admin panel as if they were real. Add real records from the admin
--  screens when there is something to record.

-- Default admin. PASSWORD IS "password" - change it immediately after the
-- first login, and delete this comment once done.
INSERT INTO admin_users (username, password, email) VALUES
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'declpk@gmail.com');

-- Team members
INSERT INTO team_members (name, role, description, image, sort_order) VALUES
('Muhammad Usman', 'Director of Projects', 'Specialist in large-scale project delivery, operational efficiency, and multi-site coordination.', 'https://images.pexels.com/photos/5504388/pexels-photo-5504388.jpeg?auto=compress&cs=tinysrgb&w=600', 1),
('Engr. Kamran Saeed', 'Chief Structural Engineer', 'Expert in seismic design, structural analysis, and building code compliance for high-rise structures.', 'https://images.pexels.com/photos/31168936/pexels-photo-31168936.jpeg?auto=compress&cs=tinysrgb&w=600', 2),
('Sadia Parveen', 'Head of Safety & QA', 'Ensuring ISO-compliant safety protocols and zero-incident project delivery across all sites.', 'https://images.pexels.com/photos/34670930/pexels-photo-34670930.jpeg?auto=compress&cs=tinysrgb&w=600', 3);
