// src/components/Header/Header.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { getCurrentUser, logout } from '../../services/authService';
import AuthModal from '../Auth/AuthModal';
import CartDropdown from '../Cart/CartDropdown';
import SearchBar from '../Search/SearchBar';
import { FaShoppingCart, FaUser, FaBars, FaTimes, FaSearch } from 'react-icons/fa';

const Header = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showCartDropdown, setShowCartDropdown] = useState(false);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const currentUser = getCurrentUser();
  const { totalItems } = useCart();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    window.location.reload();
  };

  const handleLogout = () => {
    logout();
    window.location.reload();
  };

  return (
    <header className="bg-white shadow-sm py-3 px-4 sticky top-0 z-40">
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold">
            Thanh Pahm
          </Link>

          {!isMobile && (
          <nav className="flex items-center space-x-6">
            {/* Đã bỏ SearchBar từ đây */}
            <div className="flex items-center space-x-6">
              <Link 
                to="/" 
                className="text-gray-700 hover:text-black font-medium transition-colors duration-300 relative group"
              >
                TRANG CHỦ
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link 
                to="/products?category=ao" 
                className="text-gray-700 hover:text-black font-medium transition-colors duration-300 relative group"
              >
                QUẦN ÁO
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span>
              </Link>
            </div>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <button 
                    onClick={() => currentUser ? setShowAccountDropdown(!showAccountDropdown) : setShowAuthModal(true)}
                    className="flex items-center space-x-1 focus:outline-none"
                  >
                    <FaUser className="text-gray-700 hover:text-gray-900 text-lg" />
                    {currentUser && (
                      <span className="text-sm text-gray-700">{currentUser.name}</span>
                    )}
                  </button>
                  
                  {showAccountDropdown && currentUser && (
                    <div 
                      className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200"
                      onMouseLeave={() => setShowAccountDropdown(false)}
                    >
                      <Link
                        to="/profile"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setShowAccountDropdown(false)}
                      >
                        Hồ sơ
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Đăng xuất
                      </button>
                    </div>
                  )}
                </div>

                <div className="relative">
                  <button 
                    onClick={() => setShowCartDropdown(!showCartDropdown)}
                    className="flex items-center space-x-1 focus:outline-none relative"
                  >
                    <FaShoppingCart className="text-gray-700 hover:text-gray-900 text-lg" />
                    {totalItems > 0 && (
                      <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {totalItems}
                      </span>
                    )}
                  </button>
                  {showCartDropdown && (
                    <CartDropdown onClose={() => setShowCartDropdown(false)} />
                  )}
                </div>
              </div>
            </nav>
          )}

          {/* Mobile Icons */}
          {isMobile && (
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setShowMobileSearch(!showMobileSearch)}
                className="text-gray-700 hover:text-gray-900"
              >
                <FaSearch className="text-lg" />
              </button>
              
              <button 
                onClick={() => setShowCartDropdown(!showCartDropdown)}
                className="relative text-gray-700 hover:text-gray-900"
              >
                <FaShoppingCart className="text-lg" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
              
              <button 
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="text-gray-700 hover:text-gray-900"
              >
                {showMobileMenu ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
              </button>
            </div>
          )}
        </div>

        {/* Mobile Search */}
        {isMobile && showMobileSearch && (
          <div className="mt-3">
            <SearchBar />
          </div>
        )}

        {/* Mobile Menu */}
        {isMobile && showMobileMenu && (
          <div className="md:hidden bg-white py-2 px-4 shadow-lg rounded-md mt-3">
            <div className="flex flex-col space-y-3">
              <Link 
                to="/" 
                className="text-gray-700 hover:text-gray-900 font-medium py-2"
                onClick={() => setShowMobileMenu(false)}
              >
                TRANG CHỦ
              </Link>
              <Link 
                to="/products?new=true" 
                className="text-gray-700 hover:text-gray-900 font-medium py-2"
                onClick={() => setShowMobileMenu(false)}
              >
                QUẦN ÁO
              </Link>
              {currentUser ? (
                <>
                  <Link 
                    to="/profile" 
                    className="text-gray-700 hover:text-gray-900 font-medium py-2"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Hồ sơ
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setShowMobileMenu(false);
                    }}
                    className="text-left text-gray-700 hover:text-gray-900 font-medium py-2"
                  >
                    Đăng xuất
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setShowAuthModal(true);
                    setShowMobileMenu(false);
                  }}
                  className="text-left text-gray-700 hover:text-gray-900 font-medium py-2"
                >
                  Đăng nhập
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal 
          show={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}
      
      {/* Cart Dropdown for mobile */}
      {isMobile && showCartDropdown && (
        <CartDropdown onClose={() => setShowCartDropdown(false)} />
      )}
    </header>
  );
};

export default Header;
