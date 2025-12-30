// API Base URL - adjust if your backend is on a different port
const API_BASE_URL = 'http://localhost:5000/api';

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `HTTP error! status: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('API call error:', error);
    throw error;
  }
};

// Categories API
export const categoriesAPI = {
  getAll: () => apiCall('/categories'),
  
  create: (category) => apiCall('/categories', {
    method: 'POST',
    body: JSON.stringify(category),
  }),
  
  update: (id, category) => apiCall(`/categories?id=${id}`, {
    method: 'PUT',
    body: JSON.stringify(category),
  }),
  
  delete: (id) => apiCall(`/categories?id=${id}`, {
    method: 'DELETE',
  }),
};

// Products API
export const productsAPI = {
  getAll: (categoryId = null) => {
    const endpoint = categoryId ? `/products?categoryId=${categoryId}` : '/products';
    return apiCall(endpoint);
  },
  
  create: (product) => apiCall('/products', {
    method: 'POST',
    body: JSON.stringify(product),
  }),
  
  update: (id, product) => apiCall(`/products?id=${id}`, {
    method: 'PUT',
    body: JSON.stringify(product),
  }),
  
  delete: (id) => apiCall(`/products?id=${id}`, {
    method: 'DELETE',
  }),
};

// Auth API
export const authAPI = {
  login: (email, password) => apiCall('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }),
  
  check: (email) => apiCall(`/auth/check?email=${encodeURIComponent(email)}`),
};

// Upload API
export const uploadAPI = {
  uploadImage: (base64Image) => apiCall('/upload', {
    method: 'POST',
    body: JSON.stringify({ image: base64Image }),
  }),
};

export default {
  categories: categoriesAPI,
  products: productsAPI,
  auth: authAPI,
  upload: uploadAPI,
};


