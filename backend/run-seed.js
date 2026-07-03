const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function seed() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',
    multipleStatements: true
  });

  try {
    console.log('Connected to MySQL');
    
    // Create database if not exists just in case
    await connection.query('CREATE DATABASE IF NOT EXISTS phone_shop');
    await connection.query('USE phone_shop');
    
    // Read SQL file
    const sqlPath = path.join(__dirname, 'database', 'more_products.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');
    
    console.log('Executing SQL script...');
    await connection.query(sql);
    
    console.log('Successfully inserted more products!');
    
    // Verify
    const [rows] = await connection.query('SELECT COUNT(*) as count FROM products');
    console.log(`Total products in database: ${rows[0].count}`);
    
  } catch (err) {
    console.error('Error executing SQL:', err);
  } finally {
    await connection.end();
  }
}

seed();
