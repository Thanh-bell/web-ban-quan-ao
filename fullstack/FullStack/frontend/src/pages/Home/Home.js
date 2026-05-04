// src/pages/Home/Home.js
import React, { useEffect, useState } from 'react';
import ProductList from '../../components/Product/ProductList';
import productService from '../../services/productService';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await productService.getAllProducts();
        setProducts(data);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  if (loading) return <div>Đang tải sản phẩm...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12">
        <div className="bg-gray-100 rounded-lg p-8 md:p-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">THANH PHAM SHOP</h1>
          <p className="text-xl text-gray-600 mb-6">Phong cách thời trang dành cho giới trẻ</p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Sản phẩm của chúng tôi</h2>
        <ProductList products={products} />
      </section>
    </div>
  );
};

export default Home;