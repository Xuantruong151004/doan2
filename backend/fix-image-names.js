const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function fixImageNames() {
  const c = await mysql.createConnection({
    host: 'localhost', user: 'root', password: '123456', database: 'phone_shop'
  });

  // Fix 1: Rename files with spaces in assets/images folder
  const assetsDir = path.join(__dirname, '..', 'frontend', 'src', 'assets', 'images');
  const files = fs.readdirSync(assetsDir);
  for (const f of files) {
    if (f.includes(' ')) {
      const newName = f.replace(/ /g, '-');
      fs.renameSync(path.join(assetsDir, f), path.join(assetsDir, newName));
      console.log('Renamed file:', f, '->', newName);
    }
  }

  // Fix 2: Update DB entries where imageUrl has spaces
  const [rows] = await c.query('SELECT id, name, imageUrl FROM products WHERE imageUrl LIKE "% %"');
  console.log('DB rows with spaces:', rows.length);
  for (const r of rows) {
    const newUrl = r.imageUrl.replace(/ /g, '-');
    await c.query('UPDATE products SET imageUrl = ? WHERE id = ?', [newUrl, r.id]);
    console.log('Updated id=' + r.id + ' (' + r.name + '): ' + r.imageUrl + ' -> ' + newUrl);
  }

  // Check small/corrupt PNG files (< 15KB might be placeholder icons)
  const allFiles = fs.readdirSync(assetsDir);
  console.log('\nFile sizes:');
  for (const f of allFiles) {
    if (f === 'desktop.ini') continue;
    const stat = fs.statSync(path.join(assetsDir, f));
    const kb = (stat.size / 1024).toFixed(1);
    const warn = stat.size < 20000 ? ' <<< SMALL - may be broken' : '';
    console.log(`  ${f}: ${kb}KB${warn}`);
  }

  console.log('\nDone!');
  await c.end();
}

fixImageNames().catch(console.error);
