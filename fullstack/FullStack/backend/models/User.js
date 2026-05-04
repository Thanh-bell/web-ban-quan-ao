const { poolPromise } = require('../config/db');

class User {
  static async findByEmail(email) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('email', sql.VarChar, email)
      .query('SELECT * FROM Users WHERE email = @email');
    
    return result.recordset[0];
  }

  static async create({ name, email, password }) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('name', sql.VarChar, name)
      .input('email', sql.VarChar, email)
      .input('password', sql.VarChar, password)
      .query('INSERT INTO Users (name, email, password) OUTPUT INSERTED.* VALUES (@name, @email, @password)');
    
    return result.recordset[0];
  }
}

module.exports = User;
