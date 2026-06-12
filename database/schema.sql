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

-- ========================================
-- SEED DATA
-- ========================================

-- Default admin (change password immediately!)
INSERT INTO admin_users (username, password, email) VALUES
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'declpk@gmail.com');
-- Password: password

-- Sample testimonials
INSERT INTO testimonials (name, role, organization, location, quote, avatar, rating, sort_order, is_active) VALUES
('Muhammad Ali', 'CEO', 'Al-Rashid Developers', 'Lahore', 'DECL transformed our vision into reality. Their team\'s professionalism and attention to detail on our Gulberg commercial project was exceptional. Completed 3 weeks ahead of schedule.', 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150', 5, 1, TRUE),
('Ayesha Khan', 'Project Director', 'National Highway Authority', 'Islamabad', 'We partnered with DECL for the G-11 road infrastructure project in Islamabad. Their engineering precision and safety standards exceeded NHA requirements. A reliable partner for public-sector work.', 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150', 5, 2, TRUE),
('Brig (R) Tariq Mahmood', 'Former Director', 'FWO', 'Rawalpindi', 'Having served 30 years in FWO, I know quality infrastructure when I see it. DECL\'s work on the Rawalpindi Cantonment project stands out for its durability and timely execution. Highly recommended.', 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=150', 5, 3, TRUE),
('Engr. Shahid Javed', 'Managing Director', 'Sindh Infrastructure Co.', 'Karachi', 'DECL provided specialized manpower for our Clifton high-rise in Karachi. Skilled, punctual, and safety-conscious — exactly what our site needed. Will definitely work with them again.', 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150', 5, 4, TRUE);

-- Sample projects
INSERT INTO projects (title, category, location, image, is_featured, sort_order) VALUES
('Commercial High-Rise, Lahore', 'Structural Engineering', 'Lahore', 'https://images.pexels.com/photos/4170184/pexels-photo-4170184.jpeg?auto=compress&cs=tinysrgb&w=800', TRUE, 1),
('Urban Road Network, Punjab', 'Infrastructure Development', 'Punjab', 'https://images.pexels.com/photos/1009926/pexels-photo-1009926.jpeg?auto=compress&cs=tinysrgb&w=800', TRUE, 2),
('Green Building Complex, Islamabad', 'Sustainability Practice', 'Islamabad', 'https://images.pexels.com/photos/37687676/pexels-photo-37687676.jpeg?auto=compress&cs=tinysrgb&w=800', TRUE, 3),
('Mixed-Use Development, Karachi', 'Construction Management', 'Karachi', 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800', TRUE, 4),
('Industrial Complex, Faisalabad', 'Specialized Manpower', 'Faisalabad', 'https://images.pexels.com/photos/32716845/pexels-photo-32716845.jpeg?auto=compress&cs=tinysrgb&w=800', TRUE, 5),
('Housing Scheme, Lahore', 'Project Financing', 'Lahore', 'https://images.pexels.com/photos/11565004/pexels-photo-11565004.jpeg?auto=compress&cs=tinysrgb&w=800', TRUE, 6);

-- Team members
INSERT INTO team_members (name, role, description, image, sort_order) VALUES
('Atiq Ur Rehman', 'CEO & Founder', 'Visionary leader with 20+ years of experience in Pakistan\'s engineering and construction sector.', 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600', 1),
('Muhammad Usman', 'Director of Projects', 'Specialist in large-scale project delivery, operational efficiency, and multi-site coordination.', 'https://images.pexels.com/photos/5504388/pexels-photo-5504388.jpeg?auto=compress&cs=tinysrgb&w=600', 2),
('Engr. Kamran Saeed', 'Chief Structural Engineer', 'Expert in seismic design, structural analysis, and building code compliance for high-rise structures.', 'https://images.pexels.com/photos/31168936/pexels-photo-31168936.jpeg?auto=compress&cs=tinysrgb&w=600', 3),
('Sadia Parveen', 'Head of Safety & QA', 'Ensuring ISO-compliant safety protocols and zero-incident project delivery across all sites.', 'https://images.pexels.com/photos/34670930/pexels-photo-34670930.jpeg?auto=compress&cs=tinysrgb&w=600', 4);
