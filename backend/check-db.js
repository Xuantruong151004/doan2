const mysql = require('mysql2/promise');

async function check() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'phone_shop'
  });

  try {
    const [rows] = await connection.query('SELECT id, name, slug, imageUrl FROM products WHERE name LIKE "%OPPO Find N3%" OR name LIKE "%Xiaomi 14%" OR name LIKE "%OPPO Reno 11F%"');
    console.log(rows);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await connection.end();
  }
}

check();
