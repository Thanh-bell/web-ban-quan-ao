// src/components/Product/ProductCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { getCurrentUser } from '../../services/authService';

// src/components/Product/ProductCard.js
const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative h-64 overflow-hidden">
          <img 
            src={product.image_url} 
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-1">{product.name}</h3>
          <div className="flex justify-between items-center">
            <span className="text-gray-900 font-bold">
              {new Intl.NumberFormat('vi-VN', { 
                style: 'currency', 
                currency: 'VND' 
              }).format(product.price)}
            </span>
            <button className="bg-black text-white px-3 py-1 rounded text-sm hover:bg-gray-800 transition-colors">
              Thêm vào giỏ
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
