// src/pages/Product/ProductsPage.js
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import ProductList from '../../components/Product/ProductList';
import productService from '../../services/productService';

const ProductsPage = () => {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const searchParams = new URLSearchParams(location.search);
        const searchQuery = searchParams.get('search');
        const categoryQuery = searchParams.get('category');

        let result;
        if (searchQuery) {
          result = await productService.searchProducts(searchQuery);
        } else if (categoryQuery) {
          result = await productService.getProductsByCategory(categoryQuery);
        } else {
          result = await productService.getAllProducts();
        }

        setProducts(result);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [location.search]);

  if (loading) return <div>Loading products...</div>;
  if (error) return <div className="text-red-500">Error: {error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <ProductList products={products} />
    </div>
  );
};

export default ProductsPage;
