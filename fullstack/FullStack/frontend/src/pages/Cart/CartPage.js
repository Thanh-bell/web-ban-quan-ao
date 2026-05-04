// src/pages/Cart/CartPage.js
import React from 'react';
import { useCart } from '../../contexts/CartContext';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity,
    totalItems,
    totalPrice,
    clearCart 
  } = useCart();

  if (totalItems === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Giỏ hàng trống</h1>
        <Link 
          to="/products" 
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Giỏ hàng ({totalItems})</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {cart.map(item => (
            <div key={item.id} className="flex items-center py-4 border-b">
              <img 
                src={item.image_url} 
                alt={item.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="ml-4 flex-1">
                <h3 className="font-medium">{item.name}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
              <div className="flex items-center">
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="px-2 py-1 bg-gray-200 rounded"
                >
                  -
                </button>
                <span className="mx-2">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="px-2 py-1 bg-gray-200 rounded"
                >
                  +
                </button>
                <span className="ml-6 font-bold w-24 text-right">
                  {new Intl.NumberFormat('vi-VN', { 
                    style: 'currency', 
                    currency: 'VND' 
                  }).format(item.price * item.quantity)}
                </span>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="ml-4 text-red-500 hover:text-red-700"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="bg-gray-50 p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Tổng đơn hàng</h2>
          <div className="space-y-2 mb-6">
            <div className="flex justify-between">
              <span>Tạm tính:</span>
              <span>
                {new Intl.NumberFormat('vi-VN', { 
                  style: 'currency', 
                  currency: 'VND' 
                }).format(totalPrice)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Phí vận chuyển:</span>
              <span>Miễn phí</span>
            </div>
            <div className="border-t pt-2 mt-2 flex justify-between font-bold">
              <span>Tổng cộng:</span>
              <span>
                {new Intl.NumberFormat('vi-VN', { 
                  style: 'currency', 
                  currency: 'VND' 
                }).format(totalPrice)}
              </span>
            </div>
          </div>
          
          <button 
            onClick={clearCart}
            className="w-full mb-4 text-red-500 border border-red-500 py-2 rounded hover:bg-red-50"
          >
            Xóa giỏ hàng
          </button>
          
          <Link 
            to="/checkout" 
            className="block w-full bg-black text-white text-center py-2 rounded hover:bg-gray-800"
          >
            Thanh toán
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
