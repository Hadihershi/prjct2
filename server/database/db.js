const mysql = require('mysql2/promise');

// Database configuration for XAMPP MySQL
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'hhadi_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Create connection pool
const pool = mysql.createPool(dbConfig);

// Test connection
pool.getConnection()
  .then(connection => {
    console.log('✅ Database connected successfully');
    connection.release();
  })
  .catch(err => {
    console.error('❌ Database connection error:', err.message);
    console.error('Please make sure:');
    console.error('1. XAMPP MySQL is running');
    console.error('2. Database "hhadi_db" exists (run schema.sql in phpMyAdmin)');
    console.error('3. Database credentials are correct');
  });

module.exports = pool;


