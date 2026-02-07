
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../constants';
import { PageType } from '../types';

interface HeaderProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    if (['home', 'products', 'about', 'solutions', 'contact'].includes(id)) {
      e.preventDefault();
      onNavigate(id as PageType);
      setMobileMenuOpen(false);
      window.scrollTo(0, 0);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled || currentPage !== 'home' 
          ? 'bg-black/60 backdrop-blur-lg border-b border-neutral-800 py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a 
          href="#" 
          onClick={(e) => handleLinkClick(e, 'home')}
          className="text-2xl font-bold tracking-tighter flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-emerald-500 rounded-lg"></div>
          <span className="text-white">SmartHome</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={['home', 'products', 'about', 'solutions', 'contact'].includes(link.id) ? '#' : `#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className={`text-sm font-medium transition-colors relative group ${
                currentPage === link.id ? 'text-emerald-500' : 'text-neutral-400 hover:text-emerald-500'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-emerald-500 transition-all duration-300 ${
                currentPage === link.id ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </a>
          ))}
        </nav>

        {/* Hamburger Menu Icon */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-0 top-0 left-0 h-screen w-full bg-neutral-950 z-40 flex flex-col items-center justify-center space-y-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={['home', 'products', 'about', 'solutions', 'contact'].includes(link.id) ? '#' : `#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`text-3xl font-light transition-colors ${
                  currentPage === link.id ? 'text-emerald-500' : 'text-neutral-300 hover:text-emerald-500'
                }`}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
