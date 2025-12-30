# HHADI Backend API

Node.js backend server for the HHADI website with MySQL database.

## Features

- Categories CRUD operations
- Products CRUD operations
- Admin authentication
- Image upload handling
- MySQL database integration (XAMPP)
- CORS enabled

## Getting Started

### Prerequisites

- Node.js (v12 or higher)
- XAMPP with MySQL running
- MySQL database set up (see `database/SETUP.md`)

### Installation

1. **Install dependencies:**
   ```bash
   cd server
   npm install
   ```

2. **Set up the database:**
   - Start MySQL in XAMPP Control Panel
   - Open phpMyAdmin (http://localhost/phpmyadmin)
   - Import `database/schema.sql` (see `database/SETUP.md` for details)

3. **Configure database connection** (if needed):
   - Edit `database/db.js` if you have a MySQL password
   - Default: host=localhost, user=root, password=(empty), database=hhadi_db

### Running the Server

```bash
cd server
node server.js
```

The server will start on `http://localhost:5000` by default.

You should see: `✅ Database connected successfully`

To change the port, set the `PORT` environment variable:

```bash
PORT=3000 node server.js
```

## API Endpoints

### Categories

- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create a new category
  ```json
  {
    "name": "Category Name",
    "description": "Category description"
  }
  ```
- `PUT /api/categories?id={id}` - Update a category
- `DELETE /api/categories?id={id}` - Delete a category

### Products

- `GET /api/products` - Get all products
- `GET /api/products?categoryId={id}` - Get products by category
- `POST /api/products` - Create a new product
  ```json
  {
    "name": "Product Name",
    "description": "Product description",
    "image": "/uploads/image.png",
    "price": 29.99,
    "categoryId": 1
  }
  ```
- `PUT /api/products?id={id}` - Update a product
- `DELETE /api/products?id={id}` - Delete a product

### Authentication

- `POST /api/auth/login` - Admin login
  ```json
  {
    "email": "admin@caroil.com",
    "password": "admin123"
  }
  ```

### Upload

- `POST /api/upload` - Upload image (accepts base64 image data)
  ```json
  {
    "image": "data:image/png;base64,iVBORw0KGgoAAAANS..."
  }
  ```

## Data Storage

- **Database**: MySQL (XAMPP)
- **Database Name**: `hhadi_db`
- **Tables**: `categories`, `products`, `users`
- **Images**: Stored in `uploads/` directory and served at `/uploads/{filename}`

See `database/SETUP.md` for detailed database setup instructions.

## Project Structure

```
server/
├── database/
│   ├── db.js           # Database connection
│   ├── schema.sql      # Database schema (run in phpMyAdmin)
│   └── SETUP.md        # Database setup guide
├── routes/
│   ├── auth.js         # Authentication routes
│   ├── categories.js   # Category CRUD routes
│   ├── products.js     # Product CRUD routes
│   └── upload.js       # Image upload route
├── utils/
│   └── dataStore.js    # Database operations
├── uploads/            # Uploaded images
├── server.js           # Main server file
└── package.json        # Dependencies
```

## Database Configuration

Default configuration in `database/db.js`:
- Host: `localhost`
- User: `root`
- Password: `` (empty - XAMPP default)
- Database: `hhadi_db`

To change, edit `database/db.js` or use environment variables:
```bash
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=hhadi_db
```

