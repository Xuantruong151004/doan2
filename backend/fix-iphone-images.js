const mysql = require('mysql2/promise');

async function fix() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'phone_shop'
  });

  try {
    await connection.query('UPDATE products SET imageUrl = "/assets/images/iphone-15-pro-max.jpg" WHERE name LIKE "%iPhone 16 Pro Max%"');
    await connection.query('UPDATE products SET imageUrl = "/assets/images/iphone-15-pro.jpg" WHERE name LIKE "%iPhone 16 Pro"');
    await connection.query('UPDATE products SET imageUrl = "/assets/images/iphone-15.jpg" WHERE name LIKE "%iPhone 16 Plus%" OR name LIKE "%iPhone 16"');
    console.log('Successfully replaced fake laptop images with iPhone 15 images.');
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await connection.end();
  }
}

fix();
