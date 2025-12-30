# Frontend-Backend API Integration

All admin pages and data operations are now connected to the backend API.

## ✅ What's Connected

### 1. **Authentication (Admin Login)**
- **File**: `client/src/pages/AdminLogin.js`
- **File**: `client/src/context/AuthContext.js`
- **API**: `POST /api/auth/login`
- ✅ Login with email/password from database
- ✅ Stores login state in localStorage
- ✅ Persists across page refreshes

### 2. **Categories Management**
- **File**: `client/src/pages/AdminCategories.js`
- **API Endpoints**:
  - `GET /api/categories` - Fetch all categories
  - `POST /api/categories` - Create new category
  - `PUT /api/categories?id={id}` - Update category
  - `DELETE /api/categories?id={id}` - Delete category
- ✅ Full CRUD operations connected
- ✅ Real-time updates from database
- ✅ Error handling for operations

### 3. **Products Management**
- **File**: `client/src/pages/AdminProducts.js`
- **API Endpoints**:
  - `GET /api/products` - Fetch all products
  - `POST /api/products` - Create new product
  - `PUT /api/products?id={id}` - Update product
  - `DELETE /api/products?id={id}` - Delete product
  - `POST /api/upload` - Upload product images
- ✅ Full CRUD operations connected
- ✅ Image upload to backend
- ✅ Real-time updates from database
- ✅ Error handling for operations

### 4. **Data Loading**
- **File**: `client/src/context/AppContext.js`
- ✅ Fetches categories and products on app load
- ✅ Provides refresh functions for all pages
- ✅ Loading states
- ✅ Error handling

### 5. **Public Pages**
- **Files**: 
  - `client/src/pages/Home.js`
  - `client/src/pages/Products.js`
- ✅ Display data from backend API
- ✅ Loading states
- ✅ Real-time data from database

## 🔧 API Configuration

The API base URL is configured in `client/src/utils/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

**To change the API URL**, edit this file.

## 📁 File Structure

```
client/src/
├── utils/
│   └── api.js              # API service functions
├── context/
│   ├── AppContext.js       # Data context (connected to API)
│   └── AuthContext.js      # Auth context (connected to API)
├── pages/
│   ├── AdminLogin.js       # ✅ Connected
│   ├── AdminCategories.js  # ✅ Connected
│   ├── AdminProducts.js    # ✅ Connected
│   ├── AdminDashboard.js   # Links to other admin pages
│   ├── Home.js             # ✅ Connected
│   └── Products.js         # ✅ Connected
```

## 🚀 How It Works

1. **On App Load**:
   - `AppContext` automatically fetches categories and products from backend
   - Data is available to all components via context

2. **Admin Operations**:
   - Create/Update/Delete operations call backend API
   - After successful operation, data is refreshed from backend
   - UI updates automatically with latest data

3. **Authentication**:
   - Login credentials are validated against database
   - Login state is stored in localStorage
   - Auth state persists across page refreshes

## ⚠️ Important Notes

1. **Backend Must Be Running**: 
   - Make sure backend server is running on `http://localhost:5000`
   - Start with: `cd server && node server.js`

2. **CORS**: 
   - Backend has CORS enabled for `localhost:3000` (React dev server)

3. **Database**:
   - Make sure MySQL is running in XAMPP
   - Database `hhadi_db` must exist with proper schema

4. **Image Uploads**:
   - Images are uploaded to `server/uploads/` directory
   - Images are served at `/uploads/{filename}`

## 🐛 Troubleshooting

**"Failed to fetch" errors**:
- Check if backend server is running
- Check if API URL is correct in `api.js`
- Check browser console for detailed errors

**"Network error"**:
- Ensure backend is accessible at `http://localhost:5000`
- Check if port 5000 is available

**Data not updating**:
- Check browser console for API errors
- Verify database has data (check phpMyAdmin)
- Check backend server logs

**Login not working**:
- Verify user exists in database
- Check backend auth endpoint is working
- Verify credentials: `admin@caroil.com` / `admin123`


