const { products, categories } = require('../utils/dataStore');

const handle = async (req, res, parsedUrl, method, parseBody) => {
  try {
    switch (method) {
      case 'GET':
        // GET all products or filter by category
        const categoryId = parsedUrl.query.categoryId;
        const categoryIdInt = categoryId && !isNaN(parseInt(categoryId)) ? parseInt(categoryId) : null;
        const allProducts = await products.getAll(categoryIdInt);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(allProducts));
        break;

      case 'POST':
        // CREATE product
        try {
          const body = await parseBody(req);
          if (!body.name || !body.name.trim()) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Product name is required' }));
            return;
          }

          if (!body.categoryId) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Category ID is required' }));
            return;
          }

          // Verify category exists
          const categoryExists = await categories.getById(parseInt(body.categoryId));
          if (!categoryExists) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Category does not exist' }));
            return;
          }

          const newProduct = await products.create(
            body.name.trim(),
            body.description,
            body.image,
            parseFloat(body.price) || 0,
            parseInt(body.categoryId)
          );

          res.writeHead(201, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(newProduct));
        } catch (err) {
          console.error('Create product error:', err);
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Invalid request body' }));
        }
        break;

      case 'PUT':
        // UPDATE product
        try {
          const body = await parseBody(req);
          const id = parseInt(parsedUrl.query.id);

          if (!id || isNaN(id)) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Valid product ID is required' }));
            return;
          }

          if (!body.name || !body.name.trim()) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Product name is required' }));
            return;
          }

          if (!body.categoryId) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Category ID is required' }));
            return;
          }

          // Verify category exists
          const categoryExists = await categories.getById(parseInt(body.categoryId));
          if (!categoryExists) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Category does not exist' }));
            return;
          }

          // Check if product exists
          const existing = await products.getById(id);
          if (!existing) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Product not found' }));
            return;
          }

          const updatedProduct = await products.update(
            id,
            body.name.trim(),
            body.description,
            body.image,
            parseFloat(body.price) || 0,
            parseInt(body.categoryId)
          );

          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(updatedProduct));
        } catch (err) {
          console.error('Update product error:', err);
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Invalid request body' }));
        }
        break;

      case 'DELETE':
        // DELETE product
        try {
          const deleteId = parseInt(parsedUrl.query.id);

          if (!deleteId || isNaN(deleteId)) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Valid product ID is required' }));
            return;
          }

          // Check if product exists
          const existing = await products.getById(deleteId);
          if (!existing) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Product not found' }));
            return;
          }

          await products.delete(deleteId);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, message: 'Product deleted' }));
        } catch (err) {
          console.error('Delete product error:', err);
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Failed to delete product' }));
        }
        break;

      default:
        res.writeHead(405, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Method not allowed' }));
    }
  } catch (err) {
    console.error('Products route error:', err);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Internal server error', message: err.message }));
  }
};

module.exports = { handle };
