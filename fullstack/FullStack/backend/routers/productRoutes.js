const express = require('express');
const router = express.Router();
const { 
  getAllProducts, 
  getProductById, 
  getFeaturedProducts 
} = require('../controllers/productController');

// Lấy tất cả sản phẩm
router.get('/', getAllProducts);

// Lấy sản phẩm nổi bật
router.get('/featured', getFeaturedProducts);

// Lấy sản phẩm theo ID
router.get('/:id', getProductById);

// Tìm kiếm sản phẩm
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ 
        success: false,
        message: 'Vui lòng nhập từ khóa tìm kiếm' 
      });
    }

    const pool = await poolPromise;
    const result = await pool.request()
      .input('searchTerm', sql.NVarChar, `%${q}%`)
      .query(`SELECT * FROM Products 
              WHERE name LIKE @searchTerm 
              OR description LIKE @searchTerm`);
    
    const products = result.recordset.map(product => ({
      ...product,
      image_url: product.image_url.startsWith('http') 
        ? product.image_url 
        : `${process.env.BASE_URL}/uploads/${product.image_url}`
    }));
    
    res.json({ 
      success: true,
      data: products 
    });
  } catch (error) {
    console.error('Search products error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Lỗi khi tìm kiếm sản phẩm' 
    });
  }
});

module.exports = router;
