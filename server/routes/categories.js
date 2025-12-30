const { categories } = require('../utils/dataStore');

const handle = async (req, res, parsedUrl, method, parseBody) => {
  try {
    switch (method) {
      case 'GET':
        // GET all categories
        const allCategories = await categories.getAll();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(allCategories));
        break;

      case 'POST':
        // CREATE category
        try {
          const body = await parseBody(req);
          if (!body.name || !body.name.trim()) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Category name is required' }));
            return;
          }

          const newCategory = await categories.create(body.name.trim(), body.description);
          res.writeHead(201, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(newCategory));
        } catch (err) {
          console.error('Create category error:', err);
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Invalid request body' }));
        }
        break;

      case 'PUT':
        // UPDATE category
        try {
          const body = await parseBody(req);
          const id = parseInt(parsedUrl.query.id);

          if (!id || isNaN(id)) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Valid category ID is required' }));
            return;
          }

          if (!body.name || !body.name.trim()) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Category name is required' }));
            return;
          }

          // Check if category exists
          const existing = await categories.getById(id);
          if (!existing) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Category not found' }));
            return;
          }

          const updatedCategory = await categories.update(id, body.name.trim(), body.description);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(updatedCategory));
        } catch (err) {
          console.error('Update category error:', err);
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Invalid request body' }));
        }
        break;

      case 'DELETE':
        // DELETE category
        try {
          const deleteId = parseInt(parsedUrl.query.id);

          if (!deleteId || isNaN(deleteId)) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Valid category ID is required' }));
            return;
          }

          // Check if category exists
          const existing = await categories.getById(deleteId);
          if (!existing) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Category not found' }));
            return;
          }

          // Check if category has products
          const hasProducts = await categories.hasProducts(deleteId);
          if (hasProducts) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ 
              error: 'Cannot delete category. It is being used by products.'
            }));
            return;
          }

          await categories.delete(deleteId);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, message: 'Category deleted' }));
        } catch (err) {
          console.error('Delete category error:', err);
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Failed to delete category' }));
        }
        break;

      default:
        res.writeHead(405, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Method not allowed' }));
    }
  } catch (err) {
    console.error('Categories route error:', err);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Internal server error', message: err.message }));
  }
};

module.exports = { handle };
