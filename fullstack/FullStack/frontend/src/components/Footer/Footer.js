import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-gray-900 text-white text-center py-4 mt-10">
    <div>
      © {new Date().getFullYear()} Clothing Store. All rights reserved.
    </div>
    <div className="mt-2 space-x-4">
      <Link to="/" className="hover:underline">Home</Link>
      <Link to="/products" className="hover:underline">Products</Link>
      <Link to="/about" className="hover:underline">About</Link>
      <Link to="/contact" className="hover:underline">Contact</Link>
    </div>
  </footer>
);

export default Footer;
