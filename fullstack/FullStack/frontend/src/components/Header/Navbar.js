// src/components/Navbar/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="flex justify-center space-x-6 py-2">
      <Link to="/" className="text-gray-700 hover:text-gray-900 font-medium">TRANG CHỦ</Link>
    </nav>
  );
};

export default Navbar;
