# How to Run the Backend Server

## Quick Start

### Option 1: Using Node.js directly
```bash
cd server
node server.js
```

### Option 2: Using npm start
```bash
cd server
npm start
```

## Server Details

- **Default Port**: 5000
- **URL**: http://localhost:5000
- **No Dependencies Required**: Uses only Node.js built-in modules

## Changing the Port

To run on a different port, set the PORT environment variable:

**Windows (PowerShell):**
```powershell
$env:PORT=3000; node server.js
```

**Windows (Command Prompt):**
```cmd
set PORT=3000 && node server.js
```

**Linux/Mac:**
```bash
PORT=3000 node server.js
```

## Verifying It's Running

Once started, you should see:
```
Server running on http://localhost:5000
```

## Testing the API

Open your browser or use a tool like Postman/curl to test:

- **Get Categories**: http://localhost:5000/api/categories
- **Get Products**: http://localhost:5000/api/products

## Stopping the Server

Press `Ctrl + C` in the terminal where the server is running.


