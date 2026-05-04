const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { poolPromise, sql } = require('../config/db');
require('dotenv').config();

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ 
        success: false,
        message: 'Vui lòng điền đầy đủ thông tin' 
      });
    }

    const pool = await poolPromise;
    
    // Check if user exists
    const userExists = await pool.request()
      .input('email', sql.NVarChar(100), email)
      .query('SELECT id FROM Users WHERE email = @email');
    
    if (userExists.recordset.length > 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Email đã được đăng ký' 
      });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user
    const result = await pool.request()
      .input('name', sql.NVarChar(100), name)
      .input('email', sql.NVarChar(100), email)
      .input('password', sql.NVarChar(255), hashedPassword)
      .query(`INSERT INTO Users (name, email, password) 
              OUTPUT INSERTED.id, INSERTED.name, INSERTED.email 
              VALUES (@name, @email, @password)`);
    
    const newUser = result.recordset[0];
    
    // Create token
    const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET, { 
      expiresIn: '1h' 
    });
    
    return res.status(201).json({ 
      success: true,
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ 
      success: false,
      message: 'Lỗi hệ thống khi đăng ký' 
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ 
        success: false,
        message: 'Vui lòng nhập email và mật khẩu' 
      });
    }

    const pool = await poolPromise;
    
    // Find user
    const result = await pool.request()
      .input('email', sql.NVarChar(100), email)
      .query('SELECT id, name, email, password FROM Users WHERE email = @email');
    
    const user = result.recordset[0];
    
    if (!user) {
      return res.status(400).json({ 
        success: false,
        message: 'Email hoặc mật khẩu không đúng' 
      });
    }
    
    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ 
        success: false,
        message: 'Email hoặc mật khẩu không đúng' 
      });
    }
    
    // Create token
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { 
      expiresIn: '1h' 
    });
    
    // Remove password before sending user data
    delete user.password;
    
    return res.json({ 
      success: true,
      token,
      user
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ 
      success: false,
      message: 'Lỗi hệ thống khi đăng nhập' 
    });
  }
};

module.exports = { register, login };
