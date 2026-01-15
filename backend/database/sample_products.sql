-- =============================================
-- Sample Products Data for Phone Shop
-- Run this in MySQL Workbench after schema.sql
-- =============================================

USE phone_shop;

-- Insert sample products for Apple (category_id = 1)
INSERT INTO products (name, slug, description, price, salePrice, sku, stockQuantity, brand, model, color, storage, ram, imageUrl, categoryId, isActive, isFeatured) VALUES
('iPhone 15 Pro Max', 'iphone-15-pro-max', 'iPhone 15 Pro Max với chip A17 Pro, camera 48MP, màn hình Super Retina XDR 6.7 inch', 34990000, 32990000, 'IP15PM-256-BK', 50, 'Apple', 'iPhone 15 Pro Max', 'Titan Đen', '256GB', '8GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-15-pro-max_1.png', 1, TRUE, TRUE),
('iPhone 15 Pro', 'iphone-15-pro', 'iPhone 15 Pro với chip A17 Pro mạnh mẽ, camera 48MP, thiết kế titanium', 28990000, 27490000, 'IP15P-128-WH', 45, 'Apple', 'iPhone 15 Pro', 'Titan Trắng', '128GB', '8GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-15-pro_1.png', 1, TRUE, TRUE),
('iPhone 15', 'iphone-15', 'iPhone 15 với Dynamic Island, camera 48MP, chip A16 Bionic', 22990000, 21490000, 'IP15-128-PK', 60, 'Apple', 'iPhone 15', 'Hồng', '128GB', '6GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-15_1.png', 1, TRUE, FALSE),
('iPhone 14', 'iphone-14', 'iPhone 14 với chip A15 Bionic, camera kép 12MP', 17990000, 15990000, 'IP14-128-BL', 80, 'Apple', 'iPhone 14', 'Xanh', '128GB', '6GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-14_1.png', 1, TRUE, FALSE);

-- Insert sample products for Samsung (category_id = 2)
INSERT INTO products (name, slug, description, price, salePrice, sku, stockQuantity, brand, model, color, storage, ram, imageUrl, categoryId, isActive, isFeatured) VALUES
('Samsung Galaxy S24 Ultra', 'samsung-galaxy-s24-ultra', 'Galaxy S24 Ultra với S Pen tích hợp, camera 200MP, chip Snapdragon 8 Gen 3', 33990000, 31990000, 'SS-S24U-256-BK', 40, 'Samsung', 'Galaxy S24 Ultra', 'Titan Đen', '256GB', '12GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/a/samsung-galaxy-s24-ultra-xam.png', 2, TRUE, TRUE),
('Samsung Galaxy S24+', 'samsung-galaxy-s24-plus', 'Galaxy S24+ màn hình Dynamic AMOLED 2X 6.7 inch, chip Exynos 2400', 25990000, 23990000, 'SS-S24P-256-VL', 35, 'Samsung', 'Galaxy S24+', 'Tím', '256GB', '12GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/a/samsung-galaxy-s24-plus-tim.png', 2, TRUE, TRUE),
('Samsung Galaxy Z Fold 5', 'samsung-galaxy-z-fold-5', 'Galaxy Z Fold 5 màn hình gập, chip Snapdragon 8 Gen 2', 41990000, 38990000, 'SS-ZF5-512-BL', 25, 'Samsung', 'Galaxy Z Fold 5', 'Xanh', '512GB', '12GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/a/samsung-galaxy-z-fold5-xanh.png', 2, TRUE, FALSE),
('Samsung Galaxy A54', 'samsung-galaxy-a54', 'Galaxy A54 5G với camera 50MP, pin 5000mAh', 10490000, 8990000, 'SS-A54-128-GR', 100, 'Samsung', 'Galaxy A54', 'Xanh Lá', '128GB', '8GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/a/samsung-galaxy-a54-xanh-la.png', 2, TRUE, FALSE);

-- Insert sample products for Xiaomi (category_id = 3)
INSERT INTO products (name, slug, description, price, salePrice, sku, stockQuantity, brand, model, color, storage, ram, imageUrl, categoryId, isActive, isFeatured) VALUES
('Xiaomi 14 Ultra', 'xiaomi-14-ultra', 'Xiaomi 14 Ultra với camera Leica, chip Snapdragon 8 Gen 3', 29990000, 28490000, 'XM-14U-512-BK', 30, 'Xiaomi', 'Xiaomi 14 Ultra', 'Đen', '512GB', '16GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-14-ultra-den.png', 3, TRUE, TRUE),
('Xiaomi 13T Pro', 'xiaomi-13t-pro', 'Xiaomi 13T Pro với camera Leica 50MP, sạc nhanh 120W', 14990000, 12990000, 'XM-13TP-256-BL', 55, 'Xiaomi', 'Xiaomi 13T Pro', 'Xanh', '256GB', '12GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-13t-pro-xanh.png', 3, TRUE, FALSE),
('Redmi Note 13 Pro+', 'redmi-note-13-pro-plus', 'Redmi Note 13 Pro+ 5G với camera 200MP, sạc 120W', 9990000, 8490000, 'RN-13PP-256-WH', 70, 'Xiaomi', 'Redmi Note 13 Pro+', 'Trắng', '256GB', '8GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-redmi-note-13-pro-plus-trang.png', 3, TRUE, FALSE);

-- Insert sample products for OPPO (category_id = 4)
INSERT INTO products (name, slug, description, price, salePrice, sku, stockQuantity, brand, model, color, storage, ram, imageUrl, categoryId, isActive, isFeatured) VALUES
('OPPO Find X7 Ultra', 'oppo-find-x7-ultra', 'OPPO Find X7 Ultra với camera Hasselblad, chip Dimensity 9300', 25990000, 24490000, 'OP-FX7U-256-BK', 25, 'OPPO', 'Find X7 Ultra', 'Đen', '256GB', '16GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/o/p/oppo-find-x7-ultra-den.png', 4, TRUE, TRUE),
('OPPO Reno 11 Pro', 'oppo-reno-11-pro', 'OPPO Reno 11 Pro 5G với camera 50MP, thiết kế mỏng nhẹ', 12990000, 11490000, 'OP-R11P-256-GR', 45, 'OPPO', 'Reno 11 Pro', 'Xanh Lá', '256GB', '12GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/o/p/oppo-reno11-pro-xanh.png', 4, TRUE, FALSE),
('OPPO A98', 'oppo-a98', 'OPPO A98 5G với màn hình 120Hz, pin 5000mAh', 7990000, 6990000, 'OP-A98-256-BL', 80, 'OPPO', 'A98', 'Xanh', '256GB', '8GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/o/p/oppo-a98-xanh.png', 4, TRUE, FALSE);

-- Insert sample products for Vivo (category_id = 5)
INSERT INTO products (name, slug, description, price, salePrice, sku, stockQuantity, brand, model, color, storage, ram, imageUrl, categoryId, isActive, isFeatured) VALUES
('Vivo X100 Pro', 'vivo-x100-pro', 'Vivo X100 Pro với camera Zeiss, chip Dimensity 9300', 24990000, 22990000, 'VV-X100P-256-BK', 30, 'Vivo', 'X100 Pro', 'Đen', '256GB', '16GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/v/i/vivo-x100-pro-den.png', 5, TRUE, TRUE),
('Vivo V30 Pro', 'vivo-v30-pro', 'Vivo V30 Pro với camera Zeiss 50MP, thiết kế sang trọng', 13990000, 12490000, 'VV-V30P-256-VL', 40, 'Vivo', 'V30 Pro', 'Tím', '256GB', '12GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/v/i/vivo-v30-pro-tim.png', 5, TRUE, FALSE);

-- Insert sample products for Realme (category_id = 6)
INSERT INTO products (name, slug, description, price, salePrice, sku, stockQuantity, brand, model, color, storage, ram, imageUrl, categoryId, isActive, isFeatured) VALUES
('Realme GT 5 Pro', 'realme-gt-5-pro', 'Realme GT 5 Pro với chip Snapdragon 8 Gen 3, sạc 100W', 16990000, 14990000, 'RM-GT5P-256-BL', 35, 'Realme', 'GT 5 Pro', 'Xanh', '256GB', '12GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/r/e/realme-gt-5-pro-xanh.png', 6, TRUE, TRUE),
('Realme 12 Pro+', 'realme-12-pro-plus', 'Realme 12 Pro+ với camera periscope 64MP, màn hình cong', 11990000, 10490000, 'RM-12PP-256-GD', 50, 'Realme', '12 Pro+', 'Vàng', '256GB', '8GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/r/e/realme-12-pro-plus-vang.png', 6, TRUE, FALSE),
('Realme C67', 'realme-c67', 'Realme C67 giá rẻ với camera 108MP, pin 5000mAh', 4490000, 3990000, 'RM-C67-128-GR', 100, 'Realme', 'C67', 'Xanh Lá', '128GB', '6GB', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/r/e/realme-c67-xanh.png', 6, TRUE, FALSE);

-- Verify inserted products
SELECT COUNT(*) as total_products FROM products;

