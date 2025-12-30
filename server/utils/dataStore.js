const pool = require('../database/db');

// Categories operations
const categories = {
  // Get all categories
  getAll: async () => {
    try {
      const [rows] = await pool.execute('SELECT * FROM categories ORDER BY id ASC');
      return rows;
    } catch (err) {
      throw err;
    }
  },

  // Get category by ID
  getById: async (id) => {
    try {
      const [rows] = await pool.execute('SELECT * FROM categories WHERE id = ?', [id]);
      return rows[0] || null;
    } catch (err) {
      throw err;
    }
  },

  // Create category
  create: async (name, description) => {
    try {
      const [result] = await pool.execute(
        'INSERT INTO categories (name, description) VALUES (?, ?)',
        [name, description || '']
      );
      return { id: result.insertId, name, description: description || '' };
    } catch (err) {
      throw err;
    }
  },

  // Update category
  update: async (id, name, description) => {
    try {
      await pool.execute(
        'UPDATE categories SET name = ?, description = ? WHERE id = ?',
        [name, description || '', id]
      );
      return { id, name, description: description || '' };
    } catch (err) {
      throw err;
    }
  },

  // Delete category
  delete: async (id) => {
    try {
      const [result] = await pool.execute('DELETE FROM categories WHERE id = ?', [id]);
      return result.affectedRows > 0;
    } catch (err) {
      throw err;
    }
  },

  // Check if category has products
  hasProducts: async (categoryId) => {
    try {
      const [rows] = await pool.execute(
        'SELECT COUNT(*) as count FROM products WHERE categoryId = ?',
        [categoryId]
      );
      return rows[0].count > 0;
    } catch (err) {
      throw err;
    }
  }
};

// Products operations
const products = {
  // Get all products
  getAll: async (categoryId = null) => {
    try {
      let query = 'SELECT * FROM products ORDER BY id ASC';
      let params = [];
      
      if (categoryId) {
        query = 'SELECT * FROM products WHERE categoryId = ? ORDER BY id ASC';
        params = [categoryId];
      }
      
      const [rows] = await pool.execute(query, params);
      return rows;
    } catch (err) {
      throw err;
    }
  },

  // Get product by ID
  getById: async (id) => {
    try {
      const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [id]);
      return rows[0] || null;
    } catch (err) {
      throw err;
    }
  },

  // Create product
  create: async (name, description, image, price, categoryId) => {
    try {
      const [result] = await pool.execute(
        'INSERT INTO products (name, description, image, price, categoryId) VALUES (?, ?, ?, ?, ?)',
        [name, description || '', image || '', price, categoryId]
      );
      return {
        id: result.insertId,
        name,
        description: description || '',
        image: image || '',
        price,
        categoryId
      };
    } catch (err) {
      throw err;
    }
  },

  // Update product
  update: async (id, name, description, image, price, categoryId) => {
    try {
      // Get current image if new one not provided
      if (!image) {
        const current = await products.getById(id);
        image = current ? current.image : '';
      }

      await pool.execute(
        'UPDATE products SET name = ?, description = ?, image = ?, price = ?, categoryId = ? WHERE id = ?',
        [name, description || '', image, price, categoryId, id]
      );
      return { id, name, description: description || '', image, price, categoryId };
    } catch (err) {
      throw err;
    }
  },

  // Delete product
  delete: async (id) => {
    try {
      const [result] = await pool.execute('DELETE FROM products WHERE id = ?', [id]);
      return result.affectedRows > 0;
    } catch (err) {
      throw err;
    }
  }
};

// Users operations
const users = {
  // Get user by email
  getByEmail: async (email) => {
    try {
      const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
      return rows[0] || null;
    } catch (err) {
      throw err;
    }
  },

  // Get user by ID
  getById: async (id) => {
    try {
      const [rows] = await pool.execute('SELECT id, email, role, name, created_at FROM users WHERE id = ?', [id]);
      return rows[0] || null;
    } catch (err) {
      throw err;
    }
  },

  // Verify login credentials
  verifyLogin: async (email, password) => {
    try {
      const [rows] = await pool.execute('SELECT * FROM users WHERE email = ? AND password = ?', [email, password]);
      if (rows.length > 0) {
        const user = rows[0];
        // Return user without password
        return {
          id: user.id,
          email: user.email,
          role: user.role,
          name: user.name
        };
      }
      return null;
    } catch (err) {
      throw err;
    }
  },

  // Get all users (for admin management)
  getAll: async () => {
    try {
      const [rows] = await pool.execute('SELECT id, email, role, name, created_at FROM users ORDER BY id ASC');
      return rows;
    } catch (err) {
      throw err;
    }
  },

  // Create user
  create: async (email, password, role = 'admin', name = null) => {
    try {
      const [result] = await pool.execute(
        'INSERT INTO users (email, password, role, name) VALUES (?, ?, ?, ?)',
        [email, password, role, name]
      );
      return {
        id: result.insertId,
        email,
        role,
        name
      };
    } catch (err) {
      throw err;
    }
  },

  // Update user
  update: async (id, email, name, role) => {
    try {
      await pool.execute(
        'UPDATE users SET email = ?, name = ?, role = ? WHERE id = ?',
        [email, name, role, id]
      );
      return { id, email, name, role };
    } catch (err) {
      throw err;
    }
  },

  // Update password
  updatePassword: async (id, newPassword) => {
    try {
      await pool.execute('UPDATE users SET password = ? WHERE id = ?', [newPassword, id]);
      return true;
    } catch (err) {
      throw err;
    }
  },

  // Delete user
  delete: async (id) => {
    try {
      const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [id]);
      return result.affectedRows > 0;
    } catch (err) {
      throw err;
    }
  }
};

module.exports = { categories, products, users };
