const http = require('http');
const url = require('url');
const fs = require('fs').promises;
const path = require('path');

const PORT = process.env.PORT || 5000;
const UPLOADS_DIR = path.join(__dirname, 'uploads');

// Ensure uploads directory exists
(async () => {
  try {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
  } catch (err) {
    console.error('Error creating uploads directory:', err);
  }
})();

// Import route handlers
const categoriesRouter = require('./routes/categories');
const productsRouter = require('./routes/products');
const authRouter = require('./routes/auth');
const uploadRouter = require('./routes/upload');

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization'
};

// Parse JSON body
const parseBody = (req) => {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
};

// Main server
const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const method = req.method;
  const pathname = parsedUrl.pathname;

  // Handle CORS preflight
  if (method === 'OPTIONS') {
    res.writeHead(200, corsHeaders);
    res.end();
    return;
  }

  // Set CORS headers
  Object.entries(corsHeaders).forEach(([key, value]) => {
    res.setHeader(key, value);
  });

  try {
    // Route to appropriate handler
    if (pathname.startsWith('/api/categories')) {
      await categoriesRouter.handle(req, res, parsedUrl, method, parseBody);
    } else if (pathname.startsWith('/api/products')) {
      await productsRouter.handle(req, res, parsedUrl, method, parseBody);
    } else if (pathname.startsWith('/api/auth')) {
      await authRouter.handle(req, res, parsedUrl, method, parseBody);
    } else if (pathname.startsWith('/api/upload')) {
      await uploadRouter.handle(req, res, parsedUrl, method);
    } else if (pathname.startsWith('/uploads/')) {
      // Serve uploaded images
      const filePath = path.join(UPLOADS_DIR, pathname.replace('/uploads/', ''));
      try {
        const fileData = await fs.readFile(filePath);
        const ext = path.extname(filePath).toLowerCase();
        const contentType = ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' :
                           ext === '.png' ? 'image/png' :
                           ext === '.gif' ? 'image/gif' : 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(fileData);
      } catch (err) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'File not found' }));
      }
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Not found' }));
    }
  } catch (err) {
    console.error('Server error:', err);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Internal server error', message: err.message }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

