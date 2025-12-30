-- HHADI Database Schema
-- Run this SQL file in phpMyAdmin or MySQL command line

CREATE DATABASE IF NOT EXISTS hhadi_db;
USE hhadi_db;

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Products table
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

-- Users/Admins table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'admin',
    name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample categories
INSERT INTO categories (id, name, description) VALUES
(1, 'Engine Oils', 'High-performance oils for all engine types'),
(2, 'Gear Oils', 'Premium protection for transmissions'),
(3, 'Brake Fluids', 'Reliable braking performance')
ON DUPLICATE KEY UPDATE name=VALUES(name), description=VALUES(description);

-- Insert sample products
INSERT INTO products (id, name, description, image, price, categoryId) VALUES
(1, 'Super Lube 5W-30', 'Premium synthetic engine oil', '/logo192.png', 29.99, 1),
(2, 'Gear Master Pro', 'Advanced gear oil', '/logo192.png', 34.99, 2),
(3, 'Ultra Brake DOT 4', 'High-performance brake fluid', '/logo192.png', 19.99, 3)
ON DUPLICATE KEY UPDATE name=VALUES(name), description=VALUES(description), image=VALUES(image), price=VALUES(price), categoryId=VALUES(categoryId);

-- Insert default admin user
-- Password: admin123 (in production, use bcrypt to hash passwords)
-- Note: If user already exists, this will update it instead of causing an error
INSERT INTO users (id, email, password, role, name) VALUES
(1, 'admin@caroil.com', 'admin123', 'admin', 'Administrator')
ON DUPLICATE KEY UPDATE email=VALUES(email), password=VALUES(password), role=VALUES(role), name=VALUES(name);

