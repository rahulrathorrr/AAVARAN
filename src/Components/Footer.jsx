import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail } from 'lucide-react';
import logo from "../assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "How We Work", path: "/how-we-work" },
    { name: "Industries", path: "/industries" },
    { name: "Insights & Case Studies", path: "/insights" },
    { name: "Careers", path: "/careers" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="bg-[#0c3a2c] text-white pt-16 pb-8 border-t border-[#207a61] relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Left Side */}
          <div className="md:col-span-8 lg:col-span-7">
            
            {/* Logo + Company Name */}
            <div className="flex items-center gap-4 mb-6">
              <img 
                src={logo}
                alt="Aavaran Logo"
                className="h-14 w-auto object-contain"
              />
              <h2 className="text-2xl font-semibold tracking-widest uppercase">
                Aavaran Technologies LLP
              </h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-[#54a48b] w-6 h-6 flex-shrink-0 mt-1" />
                <p className="text-[#a8d5c4] leading-relaxed max-w-md">
                  801, Odyssey IT Park, Road No. 09, Wagle Estate, 
                  Wagle I.E., Thane, Maharashtra – 400604, India
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="text-[#54a48b] w-6 h-6 flex-shrink-0" />
                <div className="text-[#a8d5c4] flex flex-col sm:flex-row sm:gap-4">
                  <a 
                    href="mailto:hello@aavarandigital.in"
                    className="hover:text-white transition-colors duration-300"
                  >
                    hello@aavarandigital.in
                  </a>
                  <span className="hidden sm:block text-[#207a61]">|</span>
                  <a 
                    href="mailto:support@aavarandigital.in"
                    className="hover:text-white transition-colors duration-300"
                  >
                    support@aavarandigital.in
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="md:col-span-4 lg:col-span-5">
            <h3 className="text-lg font-semibold mb-6 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-[#a8d5c4]">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path} 
                    className="hover:text-[#54a48b] hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-[#18614c] flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#88bba6]">
          <p>© {currentYear} Aavaran Technologies LLP. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <Link 
              to="/privacy-policy" 
              className="hover:text-white transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <Link 
              to="/terms-and-conditions" 
              className="hover:text-white transition-colors duration-300"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;