import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import Button from '../ui/Button';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Packages', path: '/packages' },
  { name: 'Destinations', path: '/destinations' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const phone = import.meta.env.VITE_CONTACT_PHONE || '+91 98765 43210';
  const email = import.meta.env.VITE_CONTACT_EMAIL || 'info@skholidays.com';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const textColor = 'text-[#1a2b48]';
  const hoverColor = 'hover:text-amber-500';

  return (
    <>
      {/* Top Bar */}
      <div className="hidden md:block bg-[#1a2b48]">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-10 text-xs">
          <div className="flex items-center gap-6 text-gray-300">
            <a href={`tel:${phone}`} className="flex items-center gap-2 hover:text-amber-400 transition-colors">
              <FaPhoneAlt className="text-amber-500" size={10} />
              <span>{phone}</span>
            </a>
            <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-amber-400 transition-colors">
              <FaEnvelope className="text-amber-500" size={10} />
              <span>{email}</span>
            </a>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <FaMapMarkerAlt className="text-amber-500" size={10} />
            <span>South India&apos;s #1 Travel Brand</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="sticky top-0 z-50 bg-gray-100 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1 group">
            <span className="text-2xl md:text-3xl font-extrabold font-[Playfair_Display] text-amber-500 group-hover:scale-105 transition-transform">
              SK
            </span>
            <span className="text-2xl md:text-3xl font-extrabold font-[Playfair_Display] text-[#1a2b48]">
              Holidays
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-4 py-2 text-sm font-medium font-[Poppins] transition-colors duration-200
                    ${textColor} ${hoverColor}
                    ${isActive ? 'text-amber-500 !text-amber-500' : ''}
                  `}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-amber-500 rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a href={`tel:${phone}`} className={`text-sm font-medium ${textColor} ${hoverColor} transition-colors`}>
              <FaPhoneAlt className="inline mr-2 text-amber-500" size={12} />
              {phone}
            </a>
            <Button as={Link} to="/contact" size="sm" variant="primary">
              Book Now
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-md transition-colors ${textColor}`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
              className="fixed top-0 right-0 w-[80%] max-w-sm h-full bg-gray-100 z-50 shadow-2xl lg:hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <Link to="/" className="flex items-center gap-1" onClick={() => setMobileOpen(false)}>
                  <span className="text-2xl font-extrabold font-[Playfair_Display] text-amber-500">SK</span>
                  <span className="text-2xl font-extrabold font-[Playfair_Display] text-[#1a2b48]">Holidays</span>
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-gray-500 hover:text-gray-800"
                  aria-label="Close menu"
                >
                  <FaTimes size={20} />
                </button>
              </div>

              {/* Links */}
              <div className="flex-1 overflow-y-auto py-4">
                {navLinks.map((link, i) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setMobileOpen(false)}
                        className={`block px-6 py-3.5 text-base font-medium font-[Poppins] transition-colors
                          ${isActive
                            ? 'text-amber-500 bg-amber-50 border-r-4 border-amber-500'
                            : 'text-[#1a2b48] hover:bg-gray-50 hover:text-amber-500'
                          }
                        `}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile CTA */}
              <div className="p-5 border-t border-gray-100 space-y-3">
                <a
                  href={`tel:${phone}`}
                  className="flex items-center gap-2 text-sm text-gray-600 font-[Poppins]"
                >
                  <FaPhoneAlt className="text-amber-500" />
                  {phone}
                </a>
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2 text-sm text-gray-600 font-[Poppins]"
                >
                  <FaEnvelope className="text-amber-500" />
                  {email}
                </a>
                <Button
                  as={Link}
                  to="/contact"
                  variant="primary"
                  size="md"
                  className="w-full mt-2"
                  onClick={() => setMobileOpen(false)}
                >
                  Book Now
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
