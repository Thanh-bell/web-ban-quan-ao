const Order = require('../models/Order');

const createOrder = async (req, res) => {
  try {
    const { products, total } = req.body;
    const userId = req.user.id;

    // Validate products array
    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ message: 'Products array is required' });
    }

    const orderId = await Order.create({
      userId,
      products,
      total
    });

    res.status(201).json({ 
      success: true,
      orderId,
      message: 'Order created successfully'
    });
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.getByUserId(req.user.id);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getUserOrders
};
