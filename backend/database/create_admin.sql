-- =============================================
-- Create Admin Account for PhoneShop
-- Run this in MySQL Workbench
-- All foreign keys use snake_case: role_id
-- =============================================

USE phone_shop;

-- 1. Make sure role exists
INSERT INTO roles (id, name, description, createdAt, updatedAt) VALUES
(1, 'super_admin', 'Full access to all features', NOW(), NOW())
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- 2. Create permissions for super_admin (role_id is snake_case)
INSERT IGNORE INTO permissions (role_id, resource, action) VALUES
(1, 'products', 'create'), (1, 'products', 'read'), (1, 'products', 'update'), (1, 'products', 'delete'),
(1, 'categories', 'create'), (1, 'categories', 'read'), (1, 'categories', 'update'), (1, 'categories', 'delete'),
(1, 'orders', 'create'), (1, 'orders', 'read'), (1, 'orders', 'update'), (1, 'orders', 'delete'),
(1, 'users', 'create'), (1, 'users', 'read'), (1, 'users', 'update'), (1, 'users', 'delete'),
(1, 'admins', 'create'), (1, 'admins', 'read'), (1, 'admins', 'update'), (1, 'admins', 'delete'),
(1, 'reviews', 'read'), (1, 'reviews', 'update'), (1, 'reviews', 'delete'),
(1, 'reports', 'read');

-- 3. Delete old admin if exists
DELETE FROM admins WHERE email = 'admin@phoneshop.com';

-- 4. Create admin account
-- EMAIL: admin@phoneshop.com
-- PASSWORD: 123456
INSERT INTO admins (email, passwordHash, fullName, role_id, isActive, createdAt, updatedAt) 
VALUES ('admin@phoneshop.com', '$2b$10$u9uKd19OI7q4a5XVZuapROAnw/DiYOJWfGgfSheT4YQNSSiuOq952', 'Super Admin', 1, 1, NOW(), NOW());

-- 5. Verify admin was created
SELECT 'Admin account created successfully!' as result;
SELECT id, email, fullName, role_id, isActive FROM admins WHERE email = 'admin@phoneshop.com';

-- 6. Verify role exists
SELECT * FROM roles WHERE id = 1;

-- 7. Verify permissions exist
SELECT * FROM permissions WHERE role_id = 1;
