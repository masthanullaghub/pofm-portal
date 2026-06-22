-- Insert Companies
INSERT INTO companies (name, code, status) VALUES
('POFM System Admin', 'ADMIN001', 'ACTIVE'),
('TATA Steel', 'Client001', 'ACTIVE'),
('Test Company', 'Client002', 'INACTIVE')
ON CONFLICT (code) DO NOTHING;

-- Insert Users
-- Password hashes are placeholders - in production, use bcryptjs to generate
-- Admin password: Admin@123456
-- Broker password: Broker@123456
-- User password: User@123456
INSERT INTO users (email, username, password_hash, company_id, role, status, eori) VALUES
('admin@pofm.local', 'admin', '$2a$12$6YF6R5f6F6R5f6F6R5f6.KJ6R5f6F6R5f6F6R5f6F6R5f6F6R5f6K', NULL, 'admin', 'ACTIVE', NULL),
('broker@tatasteel.com', 'broker_user', '$2a$12$6YF6R5f6F6R5f6F6R5f6.KJ6R5f6F6R5f6F6R5f6F6R5f6F6R5f6K', (SELECT id FROM companies WHERE code='Client001'), 'broker', 'ACTIVE', 'GB123456789012'),
('user@tatasteel.com', 'tatasteel_user', '$2a$12$6YF6R5f6F6R5f6F6R5f6.KJ6R5f6F6R5f6F6R5f6F6R5f6F6R5f6K', (SELECT id FROM companies WHERE code='Client001'), 'user', 'ACTIVE', 'GB987654321001')
ON CONFLICT (email) DO NOTHING;

-- Insert Sample Declarations
INSERT INTO declarations (ref, user_id, type, status, shortcode) VALUES
('DECL-2024-001', (SELECT id FROM users WHERE email='user@tatasteel.com'), 'IMPORT', 'DRAFT', 'tatasteel_user'),
('DECL-2024-002', (SELECT id FROM users WHERE email='user@tatasteel.com'), 'EXPORT', 'SUBMITTED', 'tatasteel_user'),
('DECL-2024-003', (SELECT id FROM users WHERE email='user@tatasteel.com'), 'TRANSIT', 'CLEARED', 'tatasteel_user')
ON CONFLICT (ref) DO NOTHING;

-- Insert Report Templates
INSERT INTO report_templates (name, app_type, status) VALUES
('Monthly Declaration Summary', 'DECLARATIONS', 'ACTIVE'),
('Company Activity Report', 'COMPANIES', 'ACTIVE'),
('User Access Log', 'USERS', 'INACTIVE'),
('Customs Compliance Report', 'DECLARATIONS', 'ACTIVE')
ON CONFLICT DO NOTHING;

-- Commit changes
COMMIT;
