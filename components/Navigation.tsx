import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, BrandColor } from '../types';
import Logo from './Logo';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsOpen(false);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-transparent ${
        scrolled ? 'bg-brand-cream/90 backdrop-blur-md shadow-sm border-brand-brown/10 py-2' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo Area */}
        <NavLink to="/" className="hover:opacity-80 transition-opacity">
          <Logo 
            color={BrandColor.Brown} 
            className={scrolled ? "h-12" : "h-16"} 
            showText={true}
            stacked={false}
          />
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                font-alte text-lg tracking-wide transition-colors relative group
                ${isActive ? 'text-brand-orange font-medium' : 'text-brand-brown hover:text-brand-pink'}
              `}
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-orange transition-all duration-300 group-hover:w-full"></span>
            </NavLink>
          ))}
          <a 
            href="#contact" 
            onClick={handleScrollToContact}
            className="font-typewriter text-sm px-6 py-3 rounded-full border border-brand-brown text-brand-brown hover:bg-brand-brown hover:text-white transition-all duration-300 cursor-pointer"
          >
            Fale Comigo
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-brand-brown focus:outline-none"
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`md:hidden fixed inset-0 bg-brand-cream z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: '80px' }} 
      >
        <div className="flex flex-col items-center pt-12 space-y-8 px-6">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                font-alte text-2xl ${isActive ? 'text-brand-orange' : 'text-brand-brown'}
              `}
            >
              {item.label}
            </NavLink>
          ))}
           <a 
            href="#contact" 
            onClick={handleScrollToContact}
            className="font-typewriter text-lg px-8 py-3 rounded-full bg-brand-brown text-brand-cream mt-8 cursor-pointer"
          >
            Agendar Conversa
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;