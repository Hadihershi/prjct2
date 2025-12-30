const fs = require('fs').promises;
const path = require('path');
const { randomBytes } = require('crypto');

const UPLOADS_DIR = path.join(__dirname, '..', 'uploads');

const handle = async (req, res, parsedUrl, method) => {
  if (method === 'POST' && parsedUrl.pathname === '/api/upload') {
    try {
      const contentType = req.headers['content-type'] || '';
      
      // Handle JSON base64 upload (from frontend FileReader)
      if (contentType.includes('application/json')) {
        let body = '';
        req.on('data', chunk => {
          body += chunk.toString();
        });
        
        req.on('end', async () => {
          try {
            const jsonData = JSON.parse(body);
            
            if (jsonData.image && jsonData.image.startsWith('data:image')) {
              const base64Data = jsonData.image.replace(/^data:image\/\w+;base64,/, '');
              const imageBuffer = Buffer.from(base64Data, 'base64');
              
              // Determine file extension from data URL
              const extensionMatch = jsonData.image.match(/data:image\/(\w+);base64/);
              const extension = extensionMatch ? extensionMatch[1] : 'png';
              const filename = `${Date.now()}-${randomBytes(8).toString('hex')}.${extension}`;
              const filePath = path.join(UPLOADS_DIR, filename);
              
              await fs.writeFile(filePath, imageBuffer);
              
              res.writeHead(200, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({
                success: true,
                filename: filename,
                url: `/uploads/${filename}`,
                size: imageBuffer.length
              }));
            } else {
              res.writeHead(400, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: 'Invalid image data' }));
            }
          } catch (err) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid request body' }));
          }
        });
      } else {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Unsupported content type' }));
      }
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Upload failed', message: err.message }));
    }
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  }
};

module.exports = { handle };

