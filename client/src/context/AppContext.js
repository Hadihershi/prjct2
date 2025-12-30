import React, { createContext, useState, useEffect } from 'react';
import { categoriesAPI, productsAPI } from '../utils/api';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch categories from backend
  const fetchCategories = async () => {
    try {
      const data = await categoriesAPI.getAll();
      setCategories(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching categories:', err);
      setError('Failed to load categories');
    }
  };

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      const data = await productsAPI.getAll();
      setProducts(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products');
    }
  };

  // Load all data on mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        await Promise.all([fetchCategories(), fetchProducts()]);
      } catch (err) {
        console.error('Error loading data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Refresh categories
  const refreshCategories = async () => {
    await fetchCategories();
  };

  // Refresh products
  const refreshProducts = async () => {
    await fetchProducts();
  };

  // Refresh all data
  const refreshAll = async () => {
    setLoading(true);
    try {
      await Promise.all([fetchCategories(), fetchProducts()]);
    } catch (err) {
      console.error('Error refreshing data:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppContext.Provider 
      value={{ 
        categories, 
        setCategories,
        products, 
        setProducts,
        loading,
        error,
        refreshCategories,
        refreshProducts,
        refreshAll,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
