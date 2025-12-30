# Database Setup Guide for XAMPP

This guide will help you set up the MySQL database for the HHADI backend.

## Prerequisites

1. **XAMPP installed** - Make sure XAMPP is installed on your system
2. **MySQL running** - Start MySQL from XAMPP Control Panel

## Step-by-Step Setup

### Step 1: Start MySQL in XAMPP

1. Open **XAMPP Control Panel**
2. Click **Start** button next to **MySQL**
3. Wait until MySQL status shows as "Running"

### Step 2: Open phpMyAdmin

1. Click **Admin** button next to MySQL in XAMPP Control Panel, OR
2. Open your browser and go to: `http://localhost/phpmyadmin`

### Step 3: Import Database Schema

**Option A: Using phpMyAdmin (Recommended)**

1. In phpMyAdmin, click on **SQL** tab at the top
2. Open the file `server/database/schema.sql` in a text editor
3. Copy all the SQL code from the file
4. Paste it into the SQL query box in phpMyAdmin
5. Click **Go** button
6. You should see success messages

**Option B: Using phpMyAdmin Import**

1. In phpMyAdmin, click on **Import** tab
2. Click **Choose File** button
3. Select `server/database/schema.sql` file
4. Click **Go** button at the bottom
5. Wait for import to complete

**Option C: Using MySQL Command Line**

```bash
# Navigate to MySQL bin directory (usually in XAMPP folder)
cd C:\xampp\mysql\bin

# Login to MySQL (default XAMPP has no password)
mysql -u root

# Run the schema file
source C:\xampp\htdocs\hhadi\server\database\schema.sql

# Exit MySQL
exit;
```

### Step 4: Verify Database Created

1. In phpMyAdmin, check the left sidebar
2. You should see a database named **hhadi_db**
3. Click on it to see three tables:
   - **categories**
   - **products**
   - **users**

### Step 5: Check Default Data

1. Click on **categories** table
2. Click **Browse** tab
3. You should see 3 categories (Engine Oils, Gear Oils, Brake Fluids)
4. Click on **products** table
5. Click **Browse** tab
6. You should see 3 products
7. Click on **users** table
8. Click **Browse** tab
9. You should see 1 admin user (admin@caroil.com)

## Database Configuration

The default configuration in `server/database/db.js` is:

```javascript
host: 'localhost'
user: 'root'
password: ''  // Empty password (XAMPP default)
database: 'hhadi_db'
```

### If you changed MySQL password:

Edit `server/database/db.js` and update the password:

```javascript
password: process.env.DB_PASSWORD || 'your_password_here',
```

Or create a `.env` file in the `server` directory:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=hhadi_db
```

## Troubleshooting

### Error: "Database connection error"

1. **Check MySQL is running** in XAMPP Control Panel
2. **Check database exists**: Open phpMyAdmin and verify `hhadi_db` exists
3. **Check credentials**: Make sure username/password are correct
4. **Check port**: XAMPP MySQL uses port 3306 by default

### Error: "Unknown database 'hhadi_db'"

- Run the `schema.sql` file again to create the database

### Error: "Access denied for user 'root'@'localhost'"

- Your MySQL has a password set
- Update the password in `server/database/db.js` or use environment variables

### Reset Database

If you need to start fresh:

1. In phpMyAdmin, select `hhadi_db` database
2. Click **Operations** tab
3. Click **Drop the database** link
4. Run `schema.sql` again to recreate

## Database Structure

### Categories Table
- `id` (INT, Primary Key, Auto Increment)
- `name` (VARCHAR 255, Required)
- `description` (TEXT)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### Products Table
- `id` (INT, Primary Key, Auto Increment)
- `name` (VARCHAR 255, Required)
- `description` (TEXT)
- `image` (VARCHAR 500)
- `price` (DECIMAL 10,2, Required)
- `categoryId` (INT, Foreign Key to categories.id)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### Users Table
- `id` (INT, Primary Key, Auto Increment)
- `email` (VARCHAR 255, Required, Unique)
- `password` (VARCHAR 255, Required)
- `role` (VARCHAR 50, Default: 'admin')
- `name` (VARCHAR 255)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

**Default Admin User:**
- Email: `admin@caroil.com`
- Password: `admin123`
- Role: `admin`

**Note:** In production, passwords should be hashed using bcrypt or similar. The current implementation stores passwords in plain text for simplicity in development.

## Next Steps

After database setup is complete:

1. Install Node.js dependencies:
   ```bash
   cd server
   npm install
   ```

2. Start the backend server:
   ```bash
   node server.js
   ```

3. You should see: `✅ Database connected successfully`

