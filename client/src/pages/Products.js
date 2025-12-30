import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const { categories, products, loading } = useContext(AppContext);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  const handleCategoryClick = (category) => setSelectedCategoryId(category.id);
  const handleShowAll = () => setSelectedCategoryId(null);

  const filteredProducts = selectedCategoryId
    ? products.filter(p => p.categoryId === selectedCategoryId)
    : products;

  const selectedCategory = selectedCategoryId 
    ? categories.find(c => c.id === selectedCategoryId)
    : null;

  if (loading) {
    return (
      <div className="products-page">
        <p>Loading products and categories...</p>
      </div>
    );
  }

  return (
    <div className="products-page">
      <h2>All Categories</h2>
      <div className="category-list">
        {categories.length > 0 ? (
          categories.map(cat => (
            <CategoryCard key={cat.id} category={cat} onClick={handleCategoryClick} />
          ))
        ) : (
          <p>No categories found.</p>
        )}
      </div>

      <div className="products-header">
        <h2>{selectedCategory ? `Products in ${selectedCategory.name}` : 'All Products'}</h2>
        {selectedCategoryId && (
          <button onClick={handleShowAll} className="btn-show-all">Show All</button>
        )}
      </div>

      <div className="product-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(prod => <ProductCard key={prod.id} product={prod} />)
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Products;
