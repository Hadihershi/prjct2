const { users } = require('../utils/dataStore');

const handle = async (req, res, parsedUrl, method, parseBody) => {
  try {
    if (method === 'POST' && parsedUrl.pathname === '/api/auth/login') {
      // LOGIN endpoint
      try {
        const body = await parseBody(req);
        const { email, password } = body;

        if (!email || !password) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ 
            success: false, 
            error: 'Email and password are required' 
          }));
          return;
        }

        // Verify credentials against database
        const user = await users.verifyLogin(email, password);
        
        if (user) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ 
            success: true, 
            message: 'Login successful',
            user: user
          }));
        } else {
          res.writeHead(401, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ 
            success: false, 
            error: 'Invalid credentials' 
          }));
        }
      } catch (err) {
        console.error('Login error:', err);
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid request body' }));
      }
    } else if (method === 'GET' && parsedUrl.pathname === '/api/auth/check') {
      // CHECK AUTH endpoint (optional - for frontend to verify session)
      // This is a simple implementation - in production, use JWT tokens
      const email = parsedUrl.query.email;
      if (email) {
        const user = await users.getByEmail(email);
        if (user) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ 
            authenticated: true,
            user: { id: user.id, email: user.email, role: user.role, name: user.name }
          }));
        } else {
          res.writeHead(401, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ authenticated: false }));
        }
      } else {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Email parameter required' }));
      }
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Not found' }));
    }
  } catch (err) {
    console.error('Auth route error:', err);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Internal server error', message: err.message }));
  }
};

module.exports = { handle };
