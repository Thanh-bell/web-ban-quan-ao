//orderService
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const orderService = {
  // Tạo đơn hàng mới
  createOrder: async (orderData) => {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(orderData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Không thể tạo đơn hàng');
    }

    return await response.json();
  },

  // Lấy danh sách đơn hàng của user
  getUserOrders: async () => {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_URL}/orders/my-orders`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Không thể lấy danh sách đơn hàng');
    }

    return await response.json();
  },

  // Lấy chi tiết đơn hàng
  getOrderDetails: async (orderId) => {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_URL}/orders/${orderId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Không thể lấy thông tin đơn hàng');
    }

    return await response.json();
  },

  // Hủy đơn hàng
  cancelOrder: async (orderId) => {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_URL}/orders/${orderId}/cancel`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Không thể hủy đơn hàng');
    }

    return await response.json();
  },

  // Lấy tất cả đơn hàng (admin)
  getAllOrders: async () => {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_URL}/orders`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Không thể lấy danh sách đơn hàng');
    }

    return await response.json();
  },

  // Cập nhật trạng thái đơn hàng (admin)
  updateOrderStatus: async (orderId, status) => {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_URL}/orders/${orderId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ status })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Không thể cập nhật trạng thái đơn hàng');
    }

    return await response.json();
  }
};

export default orderService;
