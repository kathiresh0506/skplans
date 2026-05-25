import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
  FaCcPaypal,
  FaShieldAlt,
} from 'react-icons/fa';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Packages', path: '/packages' },
  { name: 'Destinations', path: '/destinations' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const destinations = [
  { name: 'Kerala', path: '/destinations' },
  { name: 'Goa', path: '/destinations' },
  { name: 'Kashmir', path: '/destinations' },
  { name: 'Rajasthan', path: '/destinations' },
  { name: 'Andaman', path: '/destinations' },
  { name: 'Bali', path: '/destinations' },
];

const socialLinks = [
  { icon: FaFacebookF, href: '#', label: 'Facebook' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
];

const Footer = () => {
  const [email, setEmail] = useState('');

  const phone = import.meta.env.VITE_CONTACT_PHONE || '+91 98765 43210';
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'info@skholidays.com';
  const address = import.meta.env.VITE_CONTACT_ADDRESS || 'Chennai, Tamil Nadu, India';

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="bg-[#0f172a] text-gray-300 font-[Poppins]">
      {/* Newsletter Section */}
      <div className="border-b border-gray-100/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-bold text-gray-100 font-[Playfair_Display]">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-gray-400 mt-1 text-sm">
                Get the latest travel deals and exclusive offers delivered to your inbox
              </p>
            </div>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex w-full md:w-auto"
            >
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 md:w-72 px-5 py-3 bg-gray-100/10 border border-gray-100/10 rounded-l-lg text-gray-100 placeholder-gray-500 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-gray-100 font-semibold rounded-r-lg transition-colors flex items-center gap-2 text-sm"
              >
                <FaPaperPlane size={14} />
                <span className="hidden sm:inline">Subscribe</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1 – About */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-1 mb-5">
              <span className="text-2xl font-extrabold font-[Playfair_Display] text-amber-500">
                SK
              </span>
              <span className="text-2xl font-extrabold font-[Playfair_Display] text-gray-100">
                Holidays
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              South India&apos;s #1 travel brand, crafting unforgettable journeys
              since 2010. We specialize in customized tour packages to
              destinations worldwide with the best prices and premium service.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-gray-100/10 flex items-center justify-center text-gray-400 hover:bg-amber-500 hover:text-gray-100 transition-all duration-300"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 – Quick Links */}
          <div>
            <h4 className="text-gray-100 font-semibold mb-5 text-base relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-amber-500 rounded-full" />
            </h4>
            <ul className="space-y-3 mt-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-amber-400 hover:pl-1 transition-all duration-200 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Popular Destinations */}
          <div>
            <h4 className="text-gray-100 font-semibold mb-5 text-base relative inline-block">
              Popular Destinations
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-amber-500 rounded-full" />
            </h4>
            <ul className="space-y-3 mt-4">
              {destinations.map((dest) => (
                <li key={dest.name}>
                  <Link
                    to={dest.path}
                    className="text-sm text-gray-400 hover:text-amber-400 hover:pl-1 transition-all duration-200 inline-block"
                  >
                    {dest.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 – Contact Info */}
          <div>
            <h4 className="text-gray-100 font-semibold mb-5 text-base relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-amber-500 rounded-full" />
            </h4>
            <ul className="space-y-4 mt-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-amber-500 mt-1 shrink-0" size={14} />
                <span className="text-sm text-gray-400 leading-relaxed">{address}</span>
              </li>
              <li>
                <a
                  href={`tel:${phone}`}
                  className="flex items-center gap-3 text-sm text-gray-400 hover:text-amber-400 transition-colors"
                >
                  <FaPhoneAlt className="text-amber-500 shrink-0" size={14} />
                  {phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-center gap-3 text-sm text-gray-400 hover:text-amber-400 transition-colors"
                >
                  <FaEnvelope className="text-amber-500 shrink-0" size={14} />
                  {contactEmail}
                </a>
              </li>
            </ul>

            {/* Trust badge */}
            <div className="mt-6 flex items-center gap-2 text-xs text-gray-500">
              <FaShieldAlt className="text-green-500" size={14} />
              <span>100% Secure Booking</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-100/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 text-center sm:text-left">
            &copy; {new Date().getFullYear()} SK Holidays. All rights reserved.
            &nbsp;|&nbsp; College Student Project Demo
          </p>
          <div className="flex items-center gap-3 text-gray-500">
            <span className="text-xs mr-2">We Accept</span>
            <FaCcVisa size={28} className="hover:text-gray-100 transition-colors" />
            <FaCcMastercard size={28} className="hover:text-gray-100 transition-colors" />
            <FaCcAmex size={28} className="hover:text-gray-100 transition-colors" />
            <FaCcPaypal size={28} className="hover:text-gray-100 transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
