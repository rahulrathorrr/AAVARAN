import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from "../assets/logo.png";

const Header = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "How We Work", path: "/how-we-work" },
    { name: "Industries", path: "/industries" },
    { name: "Insights & Case Studies", path: "/insights" },
    { name: "Careers", path: "/careers" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center text-white"
    >

      {/* Logo + Company Name */}
      <Link to="/" className="flex items-center gap-3 z-10">
        <img 
          src={logo} 
          alt="AAVARAN Logo"
          className="h-12 w-auto object-contain"
        />
        <span className="font-bold text-lg tracking-widest uppercase whitespace-nowrap">
          AAVARAN TECHNOLOGIES LLP
        </span>
      </Link>

      {/* Navigation Links */}
      <nav className="hidden lg:flex space-x-8 text-sm font-medium tracking-wide z-10">
        {navLinks.map((link, index) => (
          <Link 
            key={index} 
            to={link.path}
            className="hover:text-green-300 transition-colors duration-300"
          >
            {link.name}
          </Link>
        ))}
      </nav>
      
      {/* Mobile Menu Placeholder */}
      <div className="lg:hidden flex items-center z-10">
        <button className="text-white focus:outline-none">
          Menu
        </button>
      </div>

    </motion.header>
  );
};

export default Header;