import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/courses', label: 'Courses' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Blog' },
    { to: '/contact', label: 'Contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white border-b border-gray-100'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <img
              src="/Dnyansetu_logo.jpeg"
              alt="Dnyansetu Academy Logo"
              className="h-10 w-10 object-contain rounded-lg"
            />
            <div className="flex flex-col leading-none">
              <span className="font-extrabold text-[#0A2A5E] text-lg tracking-tight">Dnyansetu</span>
              <span className="text-[#F4A621] text-xs font-bold tracking-widest uppercase">Academy</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className={`text-sm font-semibold transition-colors duration-200 relative group ${
                  isActive(link.to) ? 'text-[#0A2A5E]' : 'text-gray-600 hover:text-[#0A2A5E]'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#F4A621] transition-all duration-300 ${isActive(link.to) ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm font-bold text-[#0A2A5E] hover:text-[#F4A621] transition-colors duration-200"
            >
              Login
            </Link>
            <Link
              to="/register"
              id="navbar-register-btn"
              className="text-sm font-bold bg-[#F4A621] text-white px-5 py-2 rounded-full hover:bg-[#e09610] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              Register
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-gray-600 hover:text-[#0A2A5E] transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full">
          <div className="px-4 pt-3 pb-5 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={toggleMenu}
                className="block px-3 py-2.5 text-base font-semibold text-gray-700 hover:text-[#0A2A5E] hover:bg-blue-50 rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              <Link to="/login" onClick={toggleMenu} className="w-full text-center py-2.5 border-2 border-[#0A2A5E] text-[#0A2A5E] rounded-full font-bold text-sm transition-colors hover:bg-[#0A2A5E] hover:text-white">
                Login
              </Link>
              <Link to="/register" onClick={toggleMenu} className="w-full text-center py-2.5 bg-[#F4A621] text-white rounded-full font-bold text-sm hover:bg-[#e09610] transition-colors">
                Register
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
