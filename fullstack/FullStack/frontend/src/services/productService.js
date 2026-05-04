// src/services/productService.js
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const productService = {
  getAllProducts: async () => {
    const response = await fetch(`${API_URL}/products`);
    if (!response.ok) {
      throw new Error('Không thể tải danh sách sản phẩm');
    }
    return await response.json();
  },

  getProductsByCategory: async (category) => {
    const response = await fetch(`${API_URL}/products?category=${category}`);
    if (!response.ok) {
      throw new Error(`Không thể tải sản phẩm theo danh mục ${category}`);
    }
    return await response.json();
  },

  searchProducts: async (searchTerm) => {
    const response = await fetch(`${API_URL}/products/search?q=${encodeURIComponent(searchTerm)}`);
    if (!response.ok) {
      throw new Error('Không thể tìm kiếm sản phẩm');
    }
    return await response.json();
  },

  getProductById: async (id) => {
    const response = await fetch(`${API_URL}/products/${id}`);
    if (!response.ok) {
      throw new Error('Không thể tải chi tiết sản phẩm');
    }
    return await response.json();
  },

  getNewArrivals: async () => {
    const response = await fetch(`${API_URL}/products/new`);
    if (!response.ok) {
      throw new Error('Không thể tải sản phẩm mới');
    }
    return await response.json();
  },
};

export default productService;
