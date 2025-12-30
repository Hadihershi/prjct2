-- Fix for duplicate user entry error
-- Run this if you get duplicate entry error

-- Option 1: Delete existing user and insert fresh (if you want to reset)
-- DELETE FROM users WHERE id = 1;

-- Option 2: Update existing user (recommended)
UPDATE users 
SET email = 'admin@caroil.com', 
    password = 'admin123', 
    role = 'admin', 
    name = 'Administrator'
WHERE id = 1;

-- Option 3: Insert only if doesn't exist (safe approach)
INSERT IGNORE INTO users (id, email, password, role, name) VALUES
(1, 'admin@caroil.com', 'admin123', 'admin', 'Administrator');


