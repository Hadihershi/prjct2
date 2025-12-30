# Quick Start Guide - MySQL Setup

## 🚀 Fast Setup (5 minutes)

### Step 1: Start MySQL in XAMPP
1. Open **XAMPP Control Panel**
2. Click **Start** next to **MySQL**

### Step 2: Create Database
1. Click **Admin** next to MySQL (opens phpMyAdmin)
2. Click **SQL** tab at top
3. Copy and paste this SQL code:

```sql
CREATE DATABASE IF NOT EXISTS hhadi_db;
USE hhadi_db;

CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    image VARCHAR(500),
    price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    categoryId INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (categoryId) REFERENCES categories(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'admin',
    name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO categories (id, name, description) VALUES
(1, 'Engine Oils', 'High-performance oils for all engine types'),
(2, 'Gear Oils', 'Premium protection for transmissions'),
(3, 'Brake Fluids', 'Reliable braking performance');

INSERT INTO products (id, name, description, image, price, categoryId) VALUES
(1, 'Super Lube 5W-30', 'Premium synthetic engine oil', '/logo192.png', 29.99, 1),
(2, 'Gear Master Pro', 'Advanced gear oil', '/logo192.png', 34.99, 2),
(3, 'Ultra Brake DOT 4', 'High-performance brake fluid', '/logo192.png', 19.99, 3);

INSERT INTO users (id, email, password, role, name) VALUES
(1, 'admin@caroil.com', 'admin123', 'admin', 'Administrator');
```

4. Click **Go**

### Step 3: Install Dependencies
```bash
cd server
npm install
```

### Step 4: Run Server
```bash
node server.js
```

You should see: `✅ Database connected successfully`

That's it! 🎉

## 📁 Database Tables

Your database now has:

- **categories** table - Stores product categories
- **products** table - Stores products linked to categories
- **users** table - Stores admin/user accounts for login

**Default Admin Credentials:**
- Email: `admin@caroil.com`
- Password: `admin123`

View them in phpMyAdmin: http://localhost/phpmyadmin

## 🔧 Troubleshooting

**"Database connection error"**
- Make sure MySQL is running in XAMPP
- Check database `hhadi_db` exists in phpMyAdmin

**"npm install" fails**
- Make sure you have Node.js installed
- Check internet connection

**Need more help?**
- See `database/SETUP.md` for detailed instructions

