// src/services/authService.js
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Helper functions for cart management
const saveUserCart = (userId, cartData) => {
  try {
    if (userId && cartData) {
      localStorage.setItem(`cart_${userId}`, JSON.stringify(cartData));
    }
  } catch (error) {
    console.error('Error saving user cart:', error);
  }
};

const getUserCart = (userId) => {
  try {
    if (userId) {
      const cart = localStorage.getItem(`cart_${userId}`);
      return cart ? JSON.parse(cart) : null;
    }
    return null;
  } catch (error) {
    console.error('Error getting user cart:', error);
    return null;
  }
};

// Auth functions with improved error handling
export const login = async (email, password) => {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.');
    }

    const data = await response.json();
    const user = data.user;
    
    // Save auth data
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(user));

    // Handle cart migration
    try {
      const guestCart = localStorage.getItem('cart');
      const userCart = getUserCart(user.id);

      if (userCart) {
        localStorage.setItem('cart', JSON.stringify(userCart));
      } else if (guestCart) {
        saveUserCart(user.id, JSON.parse(guestCart));
        localStorage.setItem('cart', guestCart);
      } else {
        localStorage.removeItem('cart');
      }
    } catch (cartError) {
      console.error('Cart migration error:', cartError);
    }

    return data;
  } catch (error) {
    console.error('Login error:', error);
    throw new Error(error.message || 'Không thể kết nối đến server. Vui lòng thử lại sau.');
  }
};

export const register = async (name, email, password) => {
  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Đăng ký thất bại. Email có thể đã được sử dụng.');
    }

    const data = await response.json();
    const user = data.user;

    // Save auth data
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(user));

    // Handle cart migration
    try {
      const guestCart = localStorage.getItem('cart');
      if (guestCart) {
        saveUserCart(user.id, JSON.parse(guestCart));
        localStorage.setItem('cart', guestCart);
      } else {
        localStorage.removeItem('cart');
      }
    } catch (cartError) {
      console.error('Cart migration error:', cartError);
    }

    return data;
  } catch (error) {
    console.error('Registration error:', error);
    throw new Error(error.message || 'Không thể kết nối đến server. Vui lòng thử lại sau.');
  }
};

export const logout = () => {
  try {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    const currentCart = localStorage.getItem('cart');

    // Save current cart before logout
    if (user && currentCart) {
      saveUserCart(user.id, JSON.parse(currentCart));
    }

    // Clear auth data
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
  } catch (error) {
    console.error('Logout error:', error);
  }
};

export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

export const syncCart = (cartData) => {
  try {
    const user = getCurrentUser();
    if (user && cartData) {
      saveUserCart(user.id, cartData);
    }
  } catch (error) {
    console.error('Error syncing cart:', error);
  }
};
