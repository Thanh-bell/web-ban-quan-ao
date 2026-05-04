const Product = require('../models/Product');


const getAllProducts = async (req, res) => {
  try {
    const products = await Product.getAll();
    // Thêm base URL nếu image_url là đường dẫn tương đối
    const productsWithFullImageUrl = products.map(product => ({
      ...product,
      image_url: product.image_url.startsWith('http') ? 
        product.image_url : 
        `${process.env.BASE_URL}/uploads/${product.image_url}`
    }));
    res.json(productsWithFullImageUrl);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getFeaturedProducts = async (req, res) => {
  try {
    const products = await ProductPage.getFeaturedProducts();
    // Thêm base URL nếu image_url là đường dẫn tương đối
    const productsWithFullImageUrl = products.map(product => ({
      ...product,
      image_url: product.image_url.startsWith('http') ? 
        product.image_url : 
        `${process.env.BASE_URL}/uploads/${product.image_url}`
    }));
    res.json(productsWithFullImageUrl);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.getById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  getFeaturedProducts
};
