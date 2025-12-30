import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const { categories, products, loading } = useContext(AppContext);

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to Car Oil Company</h1>
        <p>High-Performance Oils for Every Vehicle</p>
        <p className="hero-subtitle">Premium Quality • Expert Solutions • Trusted Performance</p>
      </section>

      <section className="categories-preview">
        <h2>Our Oil Categories</h2>
        {loading ? (
          <p>Loading categories...</p>
        ) : (
          <div className="category-list">
            {categories.length > 0 ? (
              categories.map(cat => <CategoryCard key={cat.id} category={cat} />)
            ) : (
              <p>No categories found.</p>
            )}
          </div>
        )}
      </section>

      <section className="featured-products">
        <h2>Featured Products</h2>
        {loading ? (
          <p>Loading products...</p>
        ) : (
          <div className="product-list">
            {products.length > 0 ? (
              products.slice(0, 3).map(prod => <ProductCard key={prod.id} product={prod} />)
            ) : (
              <p>No products found.</p>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
