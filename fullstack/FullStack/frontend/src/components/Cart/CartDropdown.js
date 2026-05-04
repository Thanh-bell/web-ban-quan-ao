// src/components/Cart/CartDropdown.js
import React from 'react';
import { useCart } from '../../contexts/CartContext';
import { Link } from 'react-router-dom';

const CartDropdown = () => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity,
    totalItems,
    totalPrice 
  } = useCart();

  return (
    <div className="absolute right-0 mt-2 w-72 bg-white rounded-md shadow-lg z-50">
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2">Giỏ hàng ({totalItems})</h3>
        
        {cart.length === 0 ? (
          <p className="text-gray-500">Giỏ hàng trống</p>
        ) : (
          <>
            <div className="max-h-60 overflow-y-auto">
              {cart.map(item => (
                <div key={item.id} className="flex items-center py-2 border-b">
                  <img 
                    src={item.image_url} 
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="ml-3 flex-1">
                    <h4 className="font-medium">{item.name}</h4>
                    <div className="flex items-center mt-1">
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
                      <span className="ml-auto font-bold">
                        {new Intl.NumberFormat('vi-VN', { 
                          style: 'currency', 
                          currency: 'VND' 
                        }).format(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="ml-2 text-red-500 hover:text-red-700"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
            
            <div className="mt-4 border-t pt-2">
              <div className="flex justify-between font-bold">
                <span>Tổng cộng:</span>
                <span>
                  {new Intl.NumberFormat('vi-VN', { 
                    style: 'currency', 
                    currency: 'VND' 
                  }).format(totalPrice)}
                </span>
              </div>
              <Link 
                to="/cart" 
                className="block mt-4 w-full bg-black text-white text-center py-2 rounded hover:bg-gray-800"
              >
                Xem giỏ hàng
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartDropdown;
