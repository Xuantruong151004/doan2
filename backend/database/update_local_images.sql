-- =============================================
-- Update products with LOCAL images from assets folder
-- =============================================

USE phone_shop;
SET SQL_SAFE_UPDATES = 0;

-- iPhone 5
UPDATE products SET imageUrl = '/assets/images/iphone5.jpg' 
WHERE name LIKE '%iphone 5%' OR name LIKE '%iPhone 5%';

-- OPPO A98
UPDATE products SET imageUrl = '/assets/images/oppo-a98.jpg' 
WHERE name LIKE '%OPPO A98%' OR name LIKE '%A98%';

-- OPPO Find X7 Ultra
UPDATE products SET imageUrl = '/assets/images/oppo-find-x7-ultra.jpg' 
WHERE name LIKE '%Find X%';

-- OPPO Reno 11 Pro
UPDATE products SET imageUrl = '/assets/images/oppo-reno-11-pro.jpg' 
WHERE name LIKE '%Reno 11%' OR name LIKE '%Reno11%';

-- Realme 12 Pro
UPDATE products SET imageUrl = '/assets/images/realme-12-pro.jpg' 
WHERE name LIKE '%Realme 12 Pro%';

-- Realme C67
UPDATE products SET imageUrl = '/assets/images/realme-c67.jpg' 
WHERE name LIKE '%Realme C67%';

-- Realme GT5 Pro
UPDATE products SET imageUrl = '/assets/images/realme-gt5-pro-600x600.jpg' 
WHERE name LIKE '%Realme GT%';

-- Vivo X100 Pro
UPDATE products SET imageUrl = '/assets/images/vivo x100pro.jpeg' 
WHERE name LIKE '%Vivo X100%';

-- Vivo V30 Pro
UPDATE products SET imageUrl = '/assets/images/vivo-v30-pro.jpg' 
WHERE name LIKE '%Vivo V30%';

-- Xiaomi 13T Pro
UPDATE products SET imageUrl = '/assets/images/xiaomi-13t-pro.jpg' 
WHERE name LIKE '%Xiaomi 13T%';

-- Xiaomi Redmi Note 13 Pro
UPDATE products SET imageUrl = '/assets/images/xiaomi-redmi-note-13-pro.jpg' 
WHERE name LIKE '%Redmi Note 13%';

-- Samsung S24 Ultra
UPDATE products SET imageUrl = '/assets/images/samsung-s24-ultra.png' 
WHERE name LIKE '%Galaxy S24 Ultra%';

-- ========== NEW IMAGES FROM CAMERA ROLL ==========

-- iPhone 14
UPDATE products SET imageUrl = '/assets/images/iPhone-14.jpg' 
WHERE name LIKE '%iPhone 14%' AND name NOT LIKE '%Pro%';

-- iPhone 15 Pro
UPDATE products SET imageUrl = '/assets/images/iphone-15-pro.jpg' 
WHERE name LIKE '%iPhone 15 Pro%' AND name NOT LIKE '%Max%';

-- iPhone 15 Pro Max
UPDATE products SET imageUrl = '/assets/images/iphone-15-pro-max.jpg' 
WHERE name LIKE '%iPhone 15 Pro Max%';

-- Samsung Z Fold5
UPDATE products SET imageUrl = '/assets/images/samsung z fold5.jpg' 
WHERE name LIKE '%Galaxy Z Fold%';

-- Samsung Galaxy A54
UPDATE products SET imageUrl = '/assets/images/samsung-galaxy-a54.jpg' 
WHERE name LIKE '%Galaxy A54%';

-- Samsung Galaxy S24 (not Ultra)
UPDATE products SET imageUrl = '/assets/images/samsung-galaxy-s24.jpg' 
WHERE name LIKE '%Galaxy S24%' AND name NOT LIKE '%Ultra%';

SET SQL_SAFE_UPDATES = 1;

-- Verify updates
SELECT id, name, imageUrl FROM products WHERE imageUrl LIKE '/assets/%' ORDER BY id;
