import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { productsAPI, uploadAPI } from '../utils/api';

const AdminProducts = () => {
  const { products, categories, refreshProducts, loading } = useContext(AppContext);
  const [form, setForm] = useState({ 
    id: null, 
    name: '', 
    description: '', 
    image: '', 
    imagePreview: '', 
    price: '', 
    categoryId: '' 
  });
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploading(true);
      try {
        const reader = new FileReader();
        reader.onloadend = async () => {
          const base64Image = reader.result;
          
          try {
            // Upload image to backend
            const uploadResponse = await uploadAPI.uploadImage(base64Image);
            setForm(prev => ({ 
              ...prev, 
              image: uploadResponse.url, 
              imagePreview: base64Image 
            }));
          } catch (uploadError) {
            console.error('Upload error:', uploadError);
            // Fallback: use base64 directly if upload fails
            setForm(prev => ({ 
              ...prev, 
              image: base64Image, 
              imagePreview: base64Image 
            }));
          } finally {
            setUploading(false);
          }
        };
        reader.readAsDataURL(file);
      } catch (err) {
        console.error('File read error:', err);
        setUploading(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!form.name.trim() || !form.categoryId) {
      setError('Product name and category are required');
      return;
    }

    setSaving(true);

    try {
      const productData = {
        name: form.name.trim(),
        description: form.description || '',
        image: form.image || '',
        price: parseFloat(form.price) || 0,
        categoryId: parseInt(form.categoryId),
      };

      if (editing) {
        // Update existing product
        await productsAPI.update(form.id, productData);
      } else {
        // Create new product
        await productsAPI.create(productData);
      }

      // Refresh products list from backend
      await refreshProducts();
      
      // Reset form
      setForm({ 
        id: null, 
        name: '', 
        description: '', 
        image: '', 
        imagePreview: '', 
        price: '', 
        categoryId: '' 
      });
      setEditing(false);
      setError('');
    } catch (err) {
      console.error('Save error:', err);
      setError(err.message || 'Failed to save product. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (prod) => {
    setForm({ 
      ...prod, 
      price: prod.price.toString(), 
      categoryId: prod.categoryId.toString(), 
      imagePreview: prod.image || '' 
    });
    setEditing(true);
    setError('');
  };

  const handleDelete = async (prod) => {
    if (!window.confirm(`Delete ${prod.name}?`)) {
      return;
    }

    try {
      await productsAPI.delete(prod.id);
      // Refresh products list from backend
      await refreshProducts();
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete product. Please try again.');
    }
  };

  const handleCancel = () => {
    setEditing(false);
    setForm({ 
      id: null, 
      name: '', 
      description: '', 
      image: '', 
      imagePreview: '', 
      price: '', 
      categoryId: '' 
    });
    setError('');
  };

  if (loading) {
    return <div className="admin-products"><p>Loading products...</p></div>;
  }

  return (
    <div className="admin-products">
      <h2>Manage Products</h2>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="admin-form">
        <div className="form-group">
          <label htmlFor="name">Product Name:</label>
          <input 
            id="name" 
            name="name" 
            value={form.name} 
            onChange={handleChange} 
            placeholder="Super Lube 5W-30"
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

        <div className="form-group">
          <label htmlFor="image">Image:</label>
          <input 
            id="image" 
            type="file" 
            accept="image/*" 
            onChange={handleFileChange}
            disabled={saving || uploading}
          />
          {uploading && <p>Uploading image...</p>}
          {form.imagePreview && (
            <img src={form.imagePreview} alt="Preview" className="image-preview" />
          )}
        </div>

        <div className="form-group">
          <label htmlFor="price">Price ($):</label>
          <input 
            id="price" 
            name="price" 
            type="number" 
            step="0.01" 
            value={form.price} 
            onChange={handleChange} 
            placeholder="29.99"
            disabled={saving}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="categoryId">Category:</label>
          <select 
            id="categoryId" 
            name="categoryId" 
            value={form.categoryId} 
            onChange={handleChange}
            disabled={saving}
            required
          >
            <option value="">Select category</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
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

      <div className="product-list">
        <h3>Products</h3>
        {products.length > 0 ? (
          products.map(prod => (
            <ProductCard 
              key={prod.id} 
              product={prod} 
              isAdmin={true} 
              onEdit={handleEdit} 
              onDelete={handleDelete} 
            />
          ))
        ) : (
          <p className="no-data">No products.</p>
        )}
      </div>
    </div>
  );
};

export default AdminProducts;
