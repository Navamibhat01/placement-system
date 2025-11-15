// Create Admin User with Correct Password Hash
const bcrypt = require('bcrypt');
const mysql = require('mysql2/promise');

async function createAdmin() {
  try {
    // Create database connection
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'Sanvibhat@23',
      database: 'DBMS'
    });

    console.log('✅ Connected to MySQL');

    // Hash the password "admin123"
    const hashedPassword = await bcrypt.hash('admin123', 10);
    console.log('✅ Password hashed');

    // Delete existing admin if exists
    await connection.query('DELETE FROM users WHERE email = "admin@placement.com"');
    console.log('✅ Cleared old admin user');

    // Insert new admin with correct hash
    const [result] = await connection.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Admin', 'admin@placement.com', hashedPassword, 'admin']
    );

    console.log('✅ Admin user created successfully!');
    console.log('');
    console.log('📋 Login Credentials:');
    console.log('   Email: admin@placement.com');
    console.log('   Password: admin123');
    console.log('');
    console.log('🎉 You can now login to the admin dashboard!');

    await connection.end();
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

createAdmin();
