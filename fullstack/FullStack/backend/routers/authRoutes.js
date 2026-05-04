const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// Đăng ký user mới
router.post('/register', register);

// Đăng nhập user
router.post('/login', login);

module.exports = router;
