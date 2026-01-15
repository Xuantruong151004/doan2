-- =============================================
-- Budget Products and Image Updates for Phone Shop
-- Run this in MySQL Workbench
-- =============================================

USE phone_shop;

-- Update existing products with images (based on name patterns)
UPDATE products SET imageUrl = 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-5s.png' 
WHERE name LIKE '%iphone 5%' AND (imageUrl IS NULL OR imageUrl = '');

UPDATE products SET imageUrl = 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/r/e/realme-gt-5-pro-xanh.png' 
WHERE name LIKE '%Realme GT 5 Pro%' AND (imageUrl IS NULL OR imageUrl = '');

UPDATE products SET imageUrl = 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/r/e/realme-12-pro-plus-vang.png' 
WHERE name LIKE '%Realme 12 Pro%' AND (imageUrl IS NULL OR imageUrl = '');

UPDATE products SET imageUrl = 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/r/e/realme-c67-xanh.png' 
WHERE name LIKE '%Realme C67%' AND (imageUrl IS NULL OR imageUrl = '');

UPDATE products SET imageUrl = 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/v/i/vivo-x100-pro-den.png' 
WHERE name LIKE '%Vivo X100%' AND (imageUrl IS NULL OR imageUrl = '');

-- Set default image for any products without images
UPDATE products SET imageUrl = 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/m/smartphone-placeholder.png'
WHERE imageUrl IS NULL OR imageUrl = '';

-- Get existing category IDs based on names
SET @apple_cat = (SELECT id FROM categories WHERE name LIKE '%Apple%' OR name LIKE '%iPhone%' LIMIT 1);
SET @samsung_cat = (SELECT id FROM categories WHERE name LIKE '%Samsung%' LIMIT 1);
SET @xiaomi_cat = (SELECT id FROM categories WHERE name LIKE '%Xiaomi%' LIMIT 1);
SET @oppo_cat = (SELECT id FROM categories WHERE name LIKE '%OPPO%' LIMIT 1);
SET @realme_cat = (SELECT id FROM categories WHERE name LIKE '%Realme%' LIMIT 1);

-- Use default category 1 if not found
SET @apple_cat = COALESCE(@apple_cat, 1);
SET @samsung_cat = COALESCE(@samsung_cat, 2);
SET @xiaomi_cat = COALESCE(@xiaomi_cat, 3);
SET @oppo_cat = COALESCE(@oppo_cat, 4);
SET @realme_cat = COALESCE(@realme_cat, 6);

-- Insert budget-friendly products with images
INSERT INTO products (name, slug, description, price, salePrice, sku, stockQuantity, brand, model, color, storage, ram, imageUrl, categoryId, isActive, isFeatured, lowStockThreshold) VALUES

-- Apple Budget
('iPhone SE (2022)', 'iphone-se-2022', 'iPhone SE thế hệ 3 với chip A15 Bionic mạnh mẽ, màn hình Retina HD 4.7 inch', 12990000, 10990000, 'IP-SE3-64-RD', 80, 'Apple', 'iPhone SE 3', 'Đỏ', '64GB', '4GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-se-2022-do.png', @apple_cat, TRUE, FALSE, 10),

('iPhone 11', 'iphone-11', 'iPhone 11 với camera kép 12MP, chip A13 Bionic, pin cả ngày', 9990000, 8490000, 'IP11-64-BK', 100, 'Apple', 'iPhone 11', 'Đen', '64GB', '4GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-11-den.png', @apple_cat, TRUE, FALSE, 10),

-- Samsung Budget
('Samsung Galaxy A15', 'samsung-galaxy-a15', 'Galaxy A15 với màn hình Super AMOLED 6.5 inch, camera 50MP', 4990000, 4490000, 'SS-A15-128-BL', 150, 'Samsung', 'Galaxy A15', 'Xanh', '128GB', '4GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/a/samsung-galaxy-a15-xanh.png', @samsung_cat, TRUE, FALSE, 15),

('Samsung Galaxy A05s', 'samsung-galaxy-a05s', 'Galaxy A05s giá rẻ với màn hình 6.7 inch, camera 50MP', 3490000, 2990000, 'SS-A05S-128-BK', 200, 'Samsung', 'Galaxy A05s', 'Đen', '128GB', '4GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/a/samsung-galaxy-a05s-den.png', @samsung_cat, TRUE, FALSE, 20),

('Samsung Galaxy M14', 'samsung-galaxy-m14', 'Galaxy M14 5G với pin 6000mAh, chip Exynos 1330', 4290000, 3590000, 'SS-M14-64-SL', 120, 'Samsung', 'Galaxy M14', 'Bạc', '64GB', '4GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/a/samsung-galaxy-m14-bac.png', @samsung_cat, TRUE, FALSE, 15),

-- Xiaomi Budget  
('Redmi 13C', 'redmi-13c', 'Redmi 13C với camera 50MP, pin 5000mAh, màn hình 6.74 inch', 2990000, 2490000, 'RD-13C-128-BL', 180, 'Xiaomi', 'Redmi 13C', 'Xanh', '128GB', '4GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-redmi-13c-xanh.png', @xiaomi_cat, TRUE, FALSE, 20),

('Redmi 12', 'redmi-12', 'Redmi 12 với màn hình 90Hz, camera 50MP, sạc nhanh 18W', 3490000, 2990000, 'RD-12-128-GR', 160, 'Xiaomi', 'Redmi 12', 'Xanh Lá', '128GB', '4GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-redmi-12-xanh-la.png', @xiaomi_cat, TRUE, FALSE, 15),

('POCO M6 Pro', 'poco-m6-pro', 'POCO M6 Pro với màn hình AMOLED 120Hz, camera 64MP', 4990000, 4290000, 'PC-M6P-256-BK', 100, 'Xiaomi', 'POCO M6 Pro', 'Đen', '256GB', '8GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/p/o/poco-m6-pro-den.png', @xiaomi_cat, TRUE, TRUE, 10),

-- OPPO Budget
('OPPO A18', 'oppo-a18', 'OPPO A18 với màn hình 90Hz, camera AI, pin 5000mAh', 2990000, 2590000, 'OP-A18-128-BL', 170, 'OPPO', 'A18', 'Xanh', '128GB', '4GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/o/p/oppo-a18-xanh.png', @oppo_cat, TRUE, FALSE, 20),

('OPPO A38', 'oppo-a38', 'OPPO A38 với camera 50MP, sạc nhanh 33W, thiết kế thời trang', 3990000, 3490000, 'OP-A38-128-GD', 140, 'OPPO', 'A38', 'Vàng', '128GB', '4GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/o/p/oppo-a38-vang.png', @oppo_cat, TRUE, FALSE, 15),

('OPPO A58', 'oppo-a58', 'OPPO A58 với màn hình FHD+ 90Hz, camera 50MP, sạc 33W', 4990000, 4290000, 'OP-A58-128-BK', 120, 'OPPO', 'A58', 'Đen', '128GB', '6GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/o/p/oppo-a58-den.png', @oppo_cat, TRUE, FALSE, 10),

-- Realme Budget
('Realme C55', 'realme-c55', 'Realme C55 với camera 64MP, sạc 33W, chip Helio G88', 3990000, 3290000, 'RM-C55-128-GD', 150, 'Realme', 'C55', 'Vàng', '128GB', '6GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/r/e/realme-c55-vang.png', @realme_cat, TRUE, FALSE, 15),

('Realme Narzo 60x', 'realme-narzo-60x', 'Realme Narzo 60x 5G với chip Dimensity 6100+, màn hình 120Hz', 4490000, 3790000, 'RM-N60X-128-BK', 130, 'Realme', 'Narzo 60x', 'Đen', '128GB', '6GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/r/e/realme-narzo-60x-den.png', @realme_cat, TRUE, FALSE, 10);

-- Verify inserted products
SELECT 'Budget products added successfully!' as result;
SELECT COUNT(*) as total_products FROM products;
SELECT id, name, price, salePrice, imageUrl FROM products ORDER BY id DESC LIMIT 15;
