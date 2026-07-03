const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
const https = require('https');

async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    // Some basic headers to fake a browser and avoid 403
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Referer': 'https://www.google.com/'
      }
    };
    
    https.get(url, options, (res) => {
      if (res.statusCode === 200) {
        const file = fs.createWriteStream(filepath);
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          resolve(true);
        });
      } else if (res.statusCode === 301 || res.statusCode === 302) {
        downloadImage(res.headers.location, filepath).then(resolve).catch(reject);
      } else {
        console.log(`Failed to download ${url}: ${res.statusCode}`);
        resolve(false);
      }
    }).on('error', (err) => {
      console.log(`Error downloading ${url}:`, err.message);
      resolve(false);
    });
  });
}

async function fixImages() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'phone_shop'
  });

  try {
    const [products] = await connection.query('SELECT id, slug, imageUrl FROM products WHERE imageUrl LIKE "http%"');
    
    const assetsDir = path.join(__dirname, '..', 'frontend', 'src', 'assets', 'images');
    if (!fs.existsSync(assetsDir)) {
      fs.mkdirSync(assetsDir, { recursive: true });
    }

    let updatedCount = 0;
    for (const product of products) {
      // Use the slug as filename
      const ext = product.imageUrl.includes('.jpg') ? '.jpg' : '.png';
      const filename = `${product.slug}${ext}`;
      const filepath = path.join(assetsDir, filename);
      
      console.log(`Downloading image for ${product.slug}...`);
      const success = await downloadImage(product.imageUrl, filepath);
      
      if (success) {
        const localUrl = `/assets/images/${filename}`;
        await connection.query('UPDATE products SET imageUrl = ? WHERE id = ?', [localUrl, product.id]);
        updatedCount++;
      }
    }
    
    console.log(`Successfully downloaded and updated ${updatedCount} product images.`);
    
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await connection.end();
  }
}

fixImages();
