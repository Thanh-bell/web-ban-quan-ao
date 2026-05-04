// src/pages/Product/ProductDetailPage.js
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import productService from '../../services/productService';
import { useCart } from '../../contexts/CartContext';
import { getCurrentUser } from '../../services/authService';
import AuthModal from '../../components/Auth/AuthModal';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    try {
      const user = getCurrentUser();
      if (!user) {
        setShowAuthModal(true);
        return;
      }
      
      addToCart(product);
      alert('Đã thêm sản phẩm vào giỏ hàng');
    } catch (err) {
      alert(err.message);
    }
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productService.getProductById(id);
        setProduct(data);
      } catch (err) {
        setError('Không thể tải thông tin sản phẩm');
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <div className="container mx-auto px-4 py-8 text-center">Đang tải...</div>;
  if (error) return <div className="container mx-auto px-4 py-8 text-center text-red-500">{error}</div>;
  if (!product) return <div className="container mx-auto px-4 py-8 text-center">Không tìm thấy sản phẩm</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-4 rounded-lg shadow">
          <img 
            src={product.image_url || '/placeholder-product.jpg'} 
            alt={product.name} 
            className="w-full h-auto object-cover rounded"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = '/placeholder-product.jpg'
            }}
          />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.category}</p>
          
          <div className="text-2xl font-bold text-gray-900 mb-6">
            {new Intl.NumberFormat('vi-VN', { 
              style: 'currency', 
              currency: 'VND' 
            }).format(product.price)}
          </div>
          
          <p className="text-gray-700 mb-8">{product.description}</p>
          
          <button 
            onClick={handleAddToCart}
            className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition-colors"
          >
            Thêm vào giỏ hàng
          </button>
          
          <div className="mt-6 pt-6 border-t">
            <h3 className="font-bold mb-2">Thông tin sản phẩm</h3>
            <ul className="text-gray-600">
              <li className="mb-1">- Chất liệu: Cotton 100%</li>
              <li className="mb-1">- Màu sắc: Đa dạng</li>
              <li className="mb-1">- Bảo hành: 1 tháng</li>
            </ul>
          </div>
        </div>
      </div>

      <AuthModal 
        show={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuthSuccess={() => {
          setShowAuthModal(false);
          addToCart(product);
        }}
      />
    </div>
  );
};

export default ProductDetailPage;
