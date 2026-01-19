import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  const handleHomeClick = () => {
    navigate('/');
  };

  const handleScroll = () => {
    setIsScrolled(window.scrollY > 0.06 * window.innerHeight);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const handleLinkClick = () => {
    setIsOpen(false); // Auto-close the menu on link click
  };

  return (
    <nav
      className={`bg-white px-4 sm:px-6 lg:px-20 shadow-lg h-[11vh]   w-full z-50 transition-all duration-500 ${
        isScrolled ? 'top-0 fixed' : 'h-[12vh]'
      }`}
    >
      <div className="flex justify-between items-center h-full">
        {/* Logo Section */}
        <div>
          <img
            onClick={handleHomeClick}
            src="/final one.png"
            className="cursor-pointer lg:w-auto lg:h-[50px] md:w-[130px] md:h-[40px] w-[140px]"
            alt="Logo"
          />
        </div>

        {/* Hamburger Icon for Mobile */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 focus:outline-none transition duration-300"
          >
            {isOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-6 h-6" />}
          </button>
        </div>

        {/* Navbar Links */}
        <div
          className={`${
            isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          } md:flex md:items-center lg:space-x-10 md:space-x-5 absolute md:relative top-[70px] md:top-0 right-0 w-full md:w-auto bg-white shadow-md md:shadow-none md:bg-transparent z-10 transition-all duration-500 ease-in-out overflow-hidden md:opacity-100 md:max-h-none`}
        >
          <Link
            to="/"
            onClick={handleLinkClick}
            className={`nav-link block md:inline-block md:text-sm lg:text-base text-base py-4 md:py-0 px-4 md:px-0 transition-all duration-300 ease-in-out hover:text-primary ${
              isActive('/') ? 'active' : ''
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={handleLinkClick}
            className={`nav-link block md:inline-block md:text-sm lg:text-base text-base py-4 md:py-0 px-4 md:px-0 transition-all duration-300 ease-in-out hover:text-primary ${
              isActive('/about') ? 'active' : ''
            }`}
          >
            About Us
          </Link>
          <Link
            to="/service"
            onClick={handleLinkClick}
            className={`nav-link block md:text-sm lg:text-base text-base md:inline-block py-4 md:py-0 px-4 md:px-0 transition-all duration-300 ease-in-out hover:text-primary ${
              isActive('/service') ? 'active' : ''
            }`}
          >
            Services
          </Link>
          <Link
            to="/careers"
            onClick={handleLinkClick}
            className={`nav-link block md:inline-block md:text-sm lg:text-base text-base py-4 md:py-0 px-4 md:px-0 transition-all duration-300 ease-in-out hover:text-primary ${
              isActive('/careers') ? 'active' : ''
            }`}
          >
            Careers
          </Link>
          <Link
            to="/casestudies"
            onClick={handleLinkClick}
            className={`nav-link block md:inline-block md:text-sm lg:text-base text-base py-4 md:py-0 px-4 md:px-0 transition-all duration-300 ease-in-out hover:text-primary ${
              isActive('/casestudies') ? 'active' : ''
            }`}
          >
            Case Studies
          </Link>
          <Link
            to="/blog"
            onClick={handleLinkClick}
            className={`nav-link block md:inline-block md:text-sm lg:text-base text-base py-4 md:py-0 px-4 md:px-0 transition-all duration-300 ease-in-out hover:text-primary ${
              isActive('/blog') ? 'active' : ''
            }`}
          >
            Blog
          </Link>

          {/* Contact Us Button for Mobile View */}
          <div className="block mb-8 md:hidden mt-4">
            <Link
              to="/contact"
              onClick={handleLinkClick}
              className="bg-gradient-to-r md:text-sm lg:text-base text-base from-primaryOne-0 to-primaryTwo-0 text-white lg:px-8 lg:py-3 px-16 py-3 rounded-lg hover:from-primaryTwo-0 hover:to-primaryOne-0 transition duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Contact Us Button for Larger Screens */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 text-white lg:px-6 lg:py-3 md:px-4 py-3 rounded-md hover:from-primaryTwo-0 hover:to-primaryOne-0 transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
