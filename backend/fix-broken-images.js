const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, '..', 'frontend', 'src', 'assets', 'images');

// Fix ảnh bị hỏng: dùng ảnh sản phẩm tương tự đã có sẵn trong local
// iphone-13.png -> dùng iphone-15.jpg (ảnh iPhone thật 40KB)
// xiaomi-14-ultra.png -> dùng xiaomi-13t-pro.jpg (ảnh Xiaomi thật 34KB)
// iphone5.jpg -> dùng iPhone-14.jpg

async function main() {
  const c = await mysql.createConnection({
    host: 'localhost', user: 'root', password: '123456', database: 'phone_shop'
  });

  const fixes = [
    { broken: '/assets/images/iphone-13.png',       good: '/assets/images/iphone-15.jpg' },
    { broken: '/assets/images/xiaomi-14-ultra.png', good: '/assets/images/xiaomi-13t-pro.jpg' },
    { broken: '/assets/images/iphone5.jpg',         good: '/assets/images/iPhone-14.jpg' },
  ];

  for (const fix of fixes) {
    const [res] = await c.query(
      'UPDATE products SET imageUrl = ? WHERE imageUrl = ?',
      [fix.good, fix.broken]
    );
    console.log(`Updated ${res.affectedRows} products: ${fix.broken} -> ${fix.good}`);
  }

  // Verify
  console.log('\n--- Verification ---');
  const [all] = await c.query('SELECT id, name, imageUrl FROM products WHERE isActive = 1 ORDER BY id');
  let ok = 0, bad = 0;
  for (const r of all) {
    if (!r.imageUrl) { console.log('✗ No image: id=' + r.id, r.name); bad++; continue; }
    const fname = r.imageUrl.replace('/assets/images/', '');
    const fpath = path.join(assetsDir, fname);
    const exists = fs.existsSync(fpath);
    const size = exists ? fs.statSync(fpath).size : 0;
    if (exists && size > 20000) { ok++; }
    else { console.log('✗ id=' + r.id, r.name, '| url:', r.imageUrl, '| size:', size); bad++; }
  }
  console.log(`\nResult: ${ok} OK, ${bad} broken out of ${all.length} products`);

  await c.end();
}

main().catch(console.error);
