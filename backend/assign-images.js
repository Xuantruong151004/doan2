const mysql = require('mysql2/promise');

async function assignImages() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'phone_shop'
  });

  try {
    const mappings = [
      { nameLike: '%OPPO Find N3%', img: '/assets/images/oppo-find-x7-ultra.jpg' },
      { nameLike: '%OPPO Reno 11F%', img: '/assets/images/oppo-reno-11-pro.jpg' },
      { nameLike: '%Xiaomi 14%', img: '/assets/images/xiaomi-14-ultra.png' },
      { nameLike: '%Redmi Note 13%', img: '/assets/images/xiaomi-redmi-note-13-pro.jpg' },
      { nameLike: '%Z Flip 5%', img: '/assets/images/samsung z fold5.jpg' },
      { nameLike: '%S23 Ultra%', img: '/assets/images/samsung-s24-ultra.png' },
      { nameLike: '%Galaxy A34%', img: '/assets/images/samsung-galaxy-a54.jpg' },
      { nameLike: '%iPhone 15 Plus%', img: '/assets/images/iphone-15.jpg' },
      { nameLike: '%iPhone 16 Plus%', img: '/assets/images/iphone-16.png' },
    ];

    for (const mapping of mappings) {
      await connection.query('UPDATE products SET imageUrl = ? WHERE name LIKE ? AND imageUrl IS NULL', [mapping.img, mapping.nameLike]);
    }

    // Default fallback for any remaining NULL
    await connection.query('UPDATE products SET imageUrl = "/assets/images/iphone-14.jpg" WHERE imageUrl IS NULL');

    console.log('Successfully assigned local images to all products with NULL image URLs.');
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await connection.end();
  }
}

assignImages();
