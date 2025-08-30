import React from 'react';
import { FiPhoneCall } from 'react-icons/fi';

const Navbar = () => {
  const navLinks = ['HOME', 'ABOUT US', 'SERVICES', 'PAGES', 'BLOG', 'CONTACT'];

  return (
    <nav className="bg-white py-4 shadow-sm">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-red-600">CCaller</h1>
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link} href="#" className="text-gray-700 hover:text-red-600 font-medium tracking-wider">
              {link}
            </a>
          ))}
        </div>
        <div className="flex items-center space-x-3">
          <FiPhoneCall className="text-red-600 text-2xl" />
          <div>
            <p className="text-sm text-gray-500">Have any questions?</p>
            <p className="font-bold text-gray-800">(+021) 1234 567 890</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;