const https = require('https');
const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, '..', 'frontend', 'src', 'assets', 'images');

// Map file cần tải lại -> URL ảnh thật từ nguồn đáng tin cậy
const toDownload = [
  {
    file: 'iphone-13.png',
    url: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone13-blue-select-2021?wid=470&hei=556&fmt=jpeg&qlt=95&.v=1629842709000'
  },
  {
    file: 'iphone-16-pro-max.png',
    url: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-16-pro-finish-select-202409-6-9inch_AV3_FMT_WHH?wid=5120&hei=2880&fmt=p-jpg&qlt=80&.v=TW9ZUk5iY3RaWUZSQjlkcGxsdnJYdjBOMkJVZ05kblV1Vyt5dDhXNTVkbkgxc0lqbzAzeERxVlgxZFFzTHBhdUF5eGZlT1ZXY0lGN2lEbHgxb0VsWW5hTVN6N1hCR3l2dW8wdFJ6OFJsVlJOZkt6MmpSSW5YQS9DbHNVdVE'
  },
  {
    file: 'iphone-16-pro.png',
    url: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-16-pro-finish-select-202409-6-3inch_AV3_FMT_WHH?wid=5120&hei=2880&fmt=p-jpg&qlt=80&.v=TW9ZUk5iY3RaWUZSQjlkcGxsdnJYdjBOMkJVZ05kblV1Vyt5dDhXNTVkbkgxc0lqbzAzeERxVlgxZFFzTHBhdUF5eGZlT1ZXY0lGN2lEbHgxb0VsWW5hTVN6N1hCR3l2dW8wdFJ6OFJsVlJOZkt6MmpSSW5YQS9DbHNVdVE'
  },
  {
    file: 'iphone-16.png',
    url: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-16-finish-select-202409-6-1inch-pink?wid=2560&hei=1440&fmt=p-jpg&qlt=80&.v=UXVnTlVsZnpaU3ZGbDJGb3hPVmE3TFBiVVM4ek1ZT0tFcGlXOHZpa1RiZ0VqUGpJM2hxT0V4Zm1ZaVBqUEpncTQwZEN1TXhVbGZLYldTNW50RDhTRnFNMGdEbmcxU3ZvRDZZRC9jUXBiREV4dGFiK0pIYzNLR3Q2VEhISU8'
  },
  {
    file: 'xiaomi-14-ultra.png',
    url: 'https://i02.appmifile.com/886_operator_sg/21/02/2024/a9ae27e18c05a0e24cd08e3eb50fe3dd.png'
  }
];

async function downloadImage(url, filepath) {
  return new Promise((resolve) => {
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'image/*,*/*;q=0.8',
      }
    };

    const makeRequest = (reqUrl) => {
      https.get(reqUrl, options, (res) => {
        if (res.statusCode === 301 || res.statusCode === 302) {
          makeRequest(res.headers.location);
          return;
        }
        if (res.statusCode === 200) {
          const file = fs.createWriteStream(filepath);
          res.pipe(file);
          file.on('finish', () => {
            file.close();
            const size = fs.statSync(filepath).size;
            console.log(`  ✓ Downloaded ${path.basename(filepath)} (${(size/1024).toFixed(1)}KB)`);
            resolve(true);
          });
        } else {
          console.log(`  ✗ Failed ${path.basename(filepath)}: HTTP ${res.statusCode}`);
          resolve(false);
        }
      }).on('error', (err) => {
        console.log(`  ✗ Error ${path.basename(filepath)}: ${err.message}`);
        resolve(false);
      });
    };

    makeRequest(url);
  });
}

async function main() {
  console.log('Downloading replacement images...\n');
  for (const item of toDownload) {
    const filepath = path.join(assetsDir, item.file);
    console.log(`Downloading ${item.file}...`);
    await downloadImage(item.url, filepath);
  }
  console.log('\nAll done!');
}

main();
