const mysql = require('mysql2/promise');

async function fix() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'phone_shop'
  });

  try {
    const [res] = await connection.query('UPDATE products SET imageUrl = NULL WHERE imageUrl LIKE "http%" AND imageUrl LIKE "%cellphones%"');
    console.log('Successfully set broken CellphoneS URLs to NULL. Updated rows:', res.affectedRows);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await connection.end();
  }
}

fix();
