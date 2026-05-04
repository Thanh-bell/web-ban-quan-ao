// src/contexts/CartContext.js
import { createContext, useContext, useState, useEffect } from 'react';
import { getCurrentUser } from '../services/authService';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Khởi tạo giỏ hàng từ localStorage
  useEffect(() => {
    const user = getCurrentUser();
    let savedCart = [];
    
    if (user) {
      // Nếu có user, ưu tiên lấy giỏ hàng của user đó
      const userCart = localStorage.getItem(`cart_${user.id}`);
      if (userCart) {
        savedCart = JSON.parse(userCart);
      }
    } else {
      // Nếu không có user, lấy giỏ hàng guest
      const guestCart = localStorage.getItem('cart');
      if (guestCart) {
        savedCart = JSON.parse(guestCart);
      }
    }
    
    setCart(savedCart);
  }, []);

  // Lưu giỏ hàng vào localStorage
  const saveCart = (newCart) => {
    const user = getCurrentUser();
    if (user) {
      // Lưu giỏ hàng theo user nếu đã đăng nhập
      localStorage.setItem(`cart_${user.id}`, JSON.stringify(newCart));
    }
    // Luôn lưu vào cart chung để xử lý khi chưa đăng nhập
    localStorage.setItem('cart', JSON.stringify(newCart));
    setCart(newCart);
  };

  // Thêm sản phẩm vào giỏ
  const addToCart = (product) => {
    const newCart = [...cart];
    const existingItem = newCart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      newCart.push({ ...product, quantity: 1 });
    }
    
    saveCart(newCart);
  };

  // Xóa sản phẩm khỏi giỏ
  const removeFromCart = (productId) => {
    const newCart = cart.filter(item => item.id !== productId);
    saveCart(newCart);
  };

  // Cập nhật số lượng
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    
    const newCart = cart.map(item =>
      item.id === productId ? { ...item, quantity } : item
    );
    
    saveCart(newCart);
  };

  // Xóa toàn bộ giỏ hàng
  const clearCart = () => {
    saveCart([]);
  };

  // Tính tổng số lượng sản phẩm
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Tính tổng giá trị đơn hàng
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider 
      value={{ 
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);