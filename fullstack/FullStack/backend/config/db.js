const sql = require('mssql');
require('dotenv').config();

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT || '1433'),
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  },
  options: {
    encrypt: false, // Nếu dùng Azure SQL thì đổi thành true
    trustServerCertificate: true, // Chỉ dùng cho môi trường dev
    enableArithAbort: true // Thêm option này để tránh warning
  }
};

// Tạo pool kết nối
const poolPromise = (async () => {
  try {
    const pool = new sql.ConnectionPool(config);
    const connection = await pool.connect();
    console.log('✅ Connected to SQL Server');
    return pool;
  } catch (err) {
    console.error('❌ Database Connection Failed:', err);
    process.exit(1);
  }
})();

// Kiểm tra kết nối định kỳ
setInterval(async () => {
  try {
    const pool = await poolPromise;
    await pool.request().query('SELECT 1');
  } catch (err) {
    console.error('Connection check failed:', err);
  }
}, 300000); // 5 phút

module.exports = {
  sql, 
  poolPromise
};
