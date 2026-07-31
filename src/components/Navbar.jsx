import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar({ activePage, onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = activePage === 'home';
  const showBg = isScrolled || !isHome;

  const handleNav = (page, sectionId) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        showBg
          ? 'bg-[#2E211A] border-b border-[#2E211A]/30 py-5 lg:py-6 shadow-md text-white'
          : 'bg-gradient-to-b from-[#2E211A]/90 via-[#2E211A]/50 to-transparent py-6 lg:py-7 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Brand Name Logo */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center group focus:outline-none py-1 cursor-pointer"
        >
          <span className="font-serif text-2xl sm:text-3xl lg:text-4xl tracking-widest font-normal uppercase leading-none transition-colors duration-300 text-white">
            Bakers House
          </span>
        </button>

        {/* Desktop Navigation Links - White Text */}
        <nav className="hidden md:flex items-center space-x-12 text-xs lg:text-sm tracking-[0.2em] font-semibold uppercase">
          <button
            onClick={() => handleNav('collection')}
            className={`transition-colors duration-300 cursor-pointer ${
              activePage === 'collection'
                ? 'text-white font-bold border-b-2 border-white pb-0.5'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Collection
          </button>
          <button
            onClick={() => handleNav('ingredients')}
            className={`transition-colors duration-300 cursor-pointer ${
              activePage === 'ingredients'
                ? 'text-white font-bold border-b-2 border-white pb-0.5'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Pure Craft
          </button>
          <button
            onClick={() => handleNav('partners')}
            className={`transition-colors duration-300 cursor-pointer ${
              activePage === 'partners'
                ? 'text-white font-bold border-b-2 border-white pb-0.5'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Retail Partners
          </button>
        </nav>

        {/* Desktop CTA - Strict Brown & White */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={() => handleNav('home', 'where-to-buy')}
            className="px-6 py-3 text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 rounded-full flex items-center space-x-2 border border-white text-white hover:bg-white hover:text-[#2E211A] font-semibold cursor-pointer"
          >
            <span>Find Nearby</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full transition-colors text-white"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[75px] bg-[#2E211A] text-white z-40 px-8 py-12 flex flex-col justify-between border-t border-white/20 animate-fadeIn">
          <div className="flex flex-col space-y-8 text-xl font-serif tracking-wider">
            <button
              onClick={() => handleNav('home')}
              className="text-left border-b border-white/20 pb-4 flex justify-between items-center text-white"
            >
              <span>Home</span>
              <ArrowUpRight className="w-5 h-5 opacity-70" />
            </button>
            <button
              onClick={() => handleNav('collection')}
              className="text-left border-b border-white/20 pb-4 flex justify-between items-center text-white"
            >
              <span>Bread Collection</span>
              <ArrowUpRight className="w-5 h-5 opacity-70" />
            </button>
            <button
              onClick={() => handleNav('ingredients')}
              className="text-left border-b border-white/20 pb-4 flex justify-between items-center text-white"
            >
              <span>Pure Four Craft</span>
              <ArrowUpRight className="w-5 h-5 opacity-70" />
            </button>
            <button
              onClick={() => handleNav('partners')}
              className="text-left border-b border-white/20 pb-4 flex justify-between items-center text-white"
            >
              <span>Retail & Wholesale Partner</span>
              <ArrowUpRight className="w-5 h-5 opacity-70" />
            </button>
          </div>

          <div className="space-y-4 pt-8">
            <button
              onClick={() => handleNav('home', 'where-to-buy')}
              className="w-full py-4 bg-white text-[#2E211A] text-xs sm:text-sm uppercase tracking-[0.2em] font-bold rounded-full text-center hover:bg-[#F7EFE5] transition-colors"
            >
              Order on Quick Commerce
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
