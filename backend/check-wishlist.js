const mysql = require('mysql2/promise');
async function main() {
  const c = await mysql.createConnection({host:'localhost',user:'root',password:'123456',database:'phone_shop'});
  
  // Check tables
  const [tables] = await c.query('SHOW TABLES');
  console.log('All tables:', tables.map(t => Object.values(t)[0]));
  
  // Try wishlist_items
  try {
    const [rows] = await c.query('SELECT wi.*, p.name, p.imageUrl FROM wishlist_items wi LEFT JOIN products p ON wi.productId=p.id LIMIT 5');
    console.log('\nWishlist items:', JSON.stringify(rows, null, 2));
  } catch(e) { console.log('wishlist_items error:', e.message); }
  
  // Try wishlists
  try {
    const [rows] = await c.query('SELECT * FROM wishlists LIMIT 5');
    console.log('wishlists:', JSON.stringify(rows, null, 2));
  } catch(e) { console.log('wishlists error:', e.message); }
  
  await c.end();
}
main().catch(console.error);
