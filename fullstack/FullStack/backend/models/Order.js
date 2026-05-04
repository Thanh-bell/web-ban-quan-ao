const { poolPromise, sql } = require('../config/db');

class Order {
  static async create({ userId, products, total, status = 'pending' }) {
    const pool = await poolPromise;
    const transaction = new sql.Transaction(pool);
    
    try {
      await transaction.begin();
      
      // Tạo order
      const orderResult = await new sql.Request(transaction)
        .input('userId', sql.Int, userId)
        .input('total', sql.Decimal(10, 2), total)
        .input('status', sql.NVarChar(50), status)
        .query(`INSERT INTO Orders (user_id, total, status) 
                OUTPUT INSERTED.id 
                VALUES (@userId, @total, @status)`);
      
      const orderId = orderResult.recordset[0].id;
      
      // Thêm order items
      for (const product of products) {
        await new sql.Request(transaction)
          .input('orderId', sql.Int, orderId)
          .input('productId', sql.Int, product.id)
          .input('quantity', sql.Int, product.quantity)
          .input('price', sql.Decimal(10, 2), product.price)
          .query(`INSERT INTO OrderItems (order_id, product_id, quantity, price)
                  VALUES (@orderId, @productId, @quantity, @price)`);
      }
      
      await transaction.commit();
      return orderId;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  static async getByUserId(userId) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('userId', sql.Int, userId)
      .query(`SELECT o.*, 
              (SELECT STRING_AGG(CONCAT(oi.quantity, 'x ', p.name), ', ') 
               FROM OrderItems oi
               JOIN Products p ON oi.product_id = p.id
               WHERE oi.order_id = o.id) AS items
              FROM Orders o
              WHERE o.user_id = @userId
              ORDER BY o.created_at DESC`);
    
    return result.recordset;
  }
}

module.exports = Order;
