const mysql = require('mysql2/promise');

const newProducts = [
  // Apple
  { name: 'iPhone 14 Pro', slug: 'iphone-14-pro-new', desc: 'iPhone 14 Pro với Dynamic Island', price: 24990000, salePrice: 23990000, sku: 'IP14P-128', brand: 'Apple', cat: 1, img: '/assets/images/iphone-15-pro.jpg' },
  { name: 'iPhone 14 Pro Max', slug: 'iphone-14-pro-max-new', desc: 'iPhone 14 Pro Max đỉnh cao', price: 27990000, salePrice: 26990000, sku: 'IP14PM-128', brand: 'Apple', cat: 1, img: '/assets/images/iphone-15-pro-max.jpg' },
  { name: 'iPhone 13 Pro', slug: 'iphone-13-pro-new', desc: 'iPhone 13 Pro hiệu năng mạnh mẽ', price: 18990000, salePrice: 17990000, sku: 'IP13P-128', brand: 'Apple', cat: 1, img: '/assets/images/iphone-13.png' },
  { name: 'iPhone 12', slug: 'iphone-12-new', desc: 'iPhone 12 thiết kế vuông vức', price: 12990000, salePrice: 11990000, sku: 'IP12-64', brand: 'Apple', cat: 1, img: '/assets/images/iPhone-14.jpg' },
  
  // Samsung
  { name: 'Samsung Galaxy S23', slug: 'samsung-s23-new', desc: 'Galaxy S23 nhỏ gọn tinh tế', price: 16990000, salePrice: 15490000, sku: 'SS23-128', brand: 'Samsung', cat: 2, img: '/assets/images/samsung-galaxy-s24.jpg' },
  { name: 'Samsung Galaxy S23 Plus', slug: 'samsung-s23-plus-new', desc: 'Galaxy S23 Plus màn hình lớn', price: 19990000, salePrice: 18490000, sku: 'SS23P-256', brand: 'Samsung', cat: 2, img: '/assets/images/samsung-galaxy-s24.jpg' },
  { name: 'Samsung Galaxy A53', slug: 'samsung-a53-new', desc: 'Galaxy A53 5G pin trâu', price: 7490000, salePrice: 6890000, sku: 'SA53-128', brand: 'Samsung', cat: 2, img: '/assets/images/samsung-galaxy-a54.jpg' },
  { name: 'Samsung Galaxy Z Fold 4', slug: 'samsung-z-fold-4-new', desc: 'Galaxy Z Fold 4 màn hình gập', price: 31990000, salePrice: 29990000, sku: 'SZF4-256', brand: 'Samsung', cat: 2, img: '/assets/images/samsung z fold5.jpg' },
  { name: 'Samsung Galaxy M54', slug: 'samsung-m54-new', desc: 'Galaxy M54 pin siêu khủng', price: 8990000, salePrice: 8490000, sku: 'SM54-256', brand: 'Samsung', cat: 2, img: '/assets/images/samsung-galaxy-a54.jpg' },
  
  // OPPO
  { name: 'OPPO Reno 10 Pro', slug: 'oppo-reno-10-pro-new', desc: 'OPPO Reno 10 Pro camera chân dung', price: 13990000, salePrice: 12990000, sku: 'OPR10P-256', brand: 'OPPO', cat: 4, img: '/assets/images/oppo-reno-11-pro.jpg' },
  { name: 'OPPO A78', slug: 'oppo-a78-new', desc: 'OPPO A78 sạc nhanh siêu tốc', price: 6990000, salePrice: 6490000, sku: 'OPA78-128', brand: 'OPPO', cat: 4, img: '/assets/images/oppo-a98.jpg' },
  { name: 'OPPO Find N2 Flip', slug: 'oppo-find-n2-flip-new', desc: 'OPPO Find N2 Flip gập thời trang', price: 19990000, salePrice: 18990000, sku: 'OPFN2-256', brand: 'OPPO', cat: 4, img: '/assets/images/oppo-find-x7-ultra.jpg' },
  
  // Xiaomi
  { name: 'Xiaomi 13', slug: 'xiaomi-13-new', desc: 'Xiaomi 13 camera Leica', price: 18990000, salePrice: 17490000, sku: 'MI13-256', brand: 'Xiaomi', cat: 3, img: '/assets/images/xiaomi-13t-pro.jpg' },
  { name: 'Redmi Note 12 Pro', slug: 'redmi-note-12-pro-new', desc: 'Redmi Note 12 Pro quốc dân', price: 6990000, salePrice: 6290000, sku: 'RN12P-128', brand: 'Xiaomi', cat: 3, img: '/assets/images/xiaomi-redmi-note-13-pro.jpg' },
  { name: 'POCO F5', slug: 'poco-f5-new', desc: 'POCO F5 cấu hình gaming', price: 8990000, salePrice: 8490000, sku: 'POCOF5-256', brand: 'Xiaomi', cat: 3, img: '/assets/images/xiaomi-13t-pro.jpg' },
  
  // Vivo
  { name: 'Vivo V29', slug: 'vivo-v29-new', desc: 'Vivo V29 Aura Light', price: 12990000, salePrice: 11990000, sku: 'VV29-256', brand: 'Vivo', cat: 5, img: '/assets/images/vivo-v30-pro.jpg' },
  { name: 'Vivo Y36', slug: 'vivo-y36-new', desc: 'Vivo Y36 thiết kế đẹp', price: 5990000, salePrice: 5490000, sku: 'VY36-128', brand: 'Vivo', cat: 5, img: '/assets/images/vivo-v30-pro.jpg' },
  
  // Realme
  { name: 'Realme 11 Pro', slug: 'realme-11-pro-new', desc: 'Realme 11 Pro mặt lưng da', price: 11990000, salePrice: 10990000, sku: 'RM11P-256', brand: 'Realme', cat: 6, img: '/assets/images/realme-12-pro.jpg' },
  { name: 'Realme C55', slug: 'realme-c55-new', desc: 'Realme C55 sạc SuperVOOC', price: 4990000, salePrice: 4490000, sku: 'RMC55-128', brand: 'Realme', cat: 6, img: '/assets/images/realme-c67.jpg' },
  { name: 'Realme GT Neo 5', slug: 'realme-gt-neo-5-new', desc: 'Realme GT Neo 5 LED độc đáo', price: 10990000, salePrice: 10490000, sku: 'RMGTN5-256', brand: 'Realme', cat: 6, img: '/assets/images/realme-gt5-pro-600x600.jpg' }
];

async function insertMore() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'phone_shop'
  });

  try {
    for (const p of newProducts) {
      await connection.query(
        `INSERT INTO products (name, slug, description, price, salePrice, sku, stockQuantity, brand, model, color, storage, ram, imageUrl, categoryId, isActive, isFeatured) 
         VALUES (?, ?, ?, ?, ?, ?, 100, ?, ?, 'Mặc định', '128GB', '8GB', ?, ?, TRUE, FALSE)`,
        [p.name, p.slug, p.desc, p.price, p.salePrice, p.sku, p.brand, p.name, p.img, p.cat]
      );
    }
    console.log(`Successfully inserted ${newProducts.length} new products!`);
  } catch (err) {
    console.error('Error inserting products:', err);
  } finally {
    await connection.end();
  }
}

insertMore();
