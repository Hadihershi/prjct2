import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import CategoryCard from '../components/CategoryCard';
import { categoriesAPI } from '../utils/api';

const AdminCategories = () => {
  const { categories, refreshCategories, loading } = useContext(AppContext);
  const [form, setForm] = useState({ id: null, name: '', description: '' });
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim()) {
      setError('Category name is required');
      return;
    }

    setSaving(true);

    try {
      const categoryData = {
        name: form.name.trim(),
        description: form.description || '',
      };

      if (editing) {
        // Update existing category
        await categoriesAPI.update(form.id, categoryData);
      } else {
        // Create new category
        await categoriesAPI.create(categoryData);
      }

      // Refresh categories list from backend
      await refreshCategories();
      
      // Reset form
      setForm({ id: null, name: '', description: '' });
      setEditing(false);
      setError('');
    } catch (err) {
      console.error('Save error:', err);
      setError(err.message || 'Failed to save category. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (category) => {
    setForm(category);
    setEditing(true);
    setError('');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) {
      return;
    }

    try {
      await categoriesAPI.delete(id);
      // Refresh categories list from backend
      await refreshCategories();
    } catch (err) {
      console.error('Delete error:', err);
      const errorMessage = err.message || 'Failed to delete category.';
      if (errorMessage.includes('being used by products')) {
        alert('Cannot delete category. It is being used by products. Please remove or reassign products first.');
      } else {
        alert('Failed to delete category. Please try again.');
      }
    }
  };

  const handleCancel = () => {
    setEditing(false);
    setForm({ id: null, name: '', description: '' });
    setError('');
  };

  if (loading) {
    return <div className="admin-categories"><p>Loading categories...</p></div>;
  }

  return (
    <div className="admin-categories">
      <h2>Manage Categories</h2>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="admin-form">
        <div className="form-group">
          <label htmlFor="name">Category Name:</label>
          <input 
            id="name" 
            name="name" 
            value={form.name} 
            onChange={handleChange} 
            placeholder="Engine Oils"
            disabled={saving}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <input 
            id="description" 
            name="description" 
            value={form.description} 
            onChange={handleChange} 
            placeholder="Description"
            disabled={saving}
          />
        </div>

        <div className="form-buttons">
          <button type="submit" disabled={saving}>
            {saving ? 'Saving...' : editing ? 'Update' : 'Add'}
          </button>
          {editing && (
            <button 
              type="button" 
              onClick={handleCancel} 
              className="btn-cancel"
              disabled={saving}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="category-list">
        <h3>Categories</h3>
        {categories.length > 0 ? (
          categories.map(cat => (
            <div key={cat.id} className="category-item">
              <CategoryCard category={cat} />
              <div className="item-actions">
                <button 
                  onClick={() => handleEdit(cat)} 
                  className="btn-edit"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(cat.id)} 
                  className="btn-delete"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-data">No categories.</p>
        )}
      </div>
    </div>
  );
};

export default AdminCategories;
