import React from 'react';

const API_BASE_URL = 'http://localhost:5000';

const ProductCard = ({ product, isAdmin, onEdit, onDelete }) => {
  const [imageError, setImageError] = React.useState(false);

  const handleEdit = () => {
    if (onEdit) onEdit(product);
  };

  const handleDelete = () => {
    if (onDelete) onDelete(product);
  };

  // Helper function to get image URL
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    
    // If it's already a full URL (http:// or https://), return as is
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    }
    
    // If it's a base64 data URL, return as is
    if (imagePath.startsWith('data:image')) {
      return imagePath;
    }
    
    // If it starts with /uploads/, it's from backend
    if (imagePath.startsWith('/uploads/')) {
      return `${API_BASE_URL}${imagePath}`;
    }
    
    // Otherwise, assume it's from the public folder (frontend)
    return imagePath;
  };

  const imageUrl = getImageUrl(product.image);
  const showPlaceholder = !imageUrl || imageError;

  return (
    <div className="product-card">
      {imageUrl && !imageError && (
        <img 
          src={imageUrl} 
          alt={product.name} 
          className="product-image" 
          onError={() => setImageError(true)}
        />
      )}
      {showPlaceholder && <div className="product-image-placeholder">🛢️</div>}
      <h4>{product.name}</h4>
      <p className="product-description">{product.description}</p>
      <div className="product-price">${product.price}</div>
      {isAdmin ? (
        <div className="admin-controls">
          <button onClick={handleEdit} className="btn-edit">Edit</button>
          <button onClick={handleDelete} className="btn-delete">Delete</button>
        </div>
      ) : null}
    </div>
  );
};

export default ProductCard;
