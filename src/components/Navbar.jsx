import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu, X, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { cart, wishlist, user } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const navigate = useNavigate();
  const location = useLocation();

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 36) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on path changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsSearchOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Story mode', path: '/product/p1?story=true' }, // link directly to the immersive Buy Now story!
    { name: 'Gifts', path: '/gifts' },
    { name: 'Subscription', path: '/subscription' },
    { name: 'Brewing Guide', path: '/brew-guide' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <nav
        className={`fixed left-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'top-0 py-3 bg-white/85 backdrop-blur-md border-b border-coffee/10 shadow-md' 
            : 'top-9 py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo - Exact user-provided logo (bold, block-letter red uppercase wordmark) */}
          <Link to="/" className="flex items-center select-none">
            <span 
              className="text-[#D91F1F] font-sans font-black text-2xl md:text-3xl tracking-tighter"
              style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}
            >
              KOFYCA
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path || (link.path.includes('story') && location.search.includes('story'));
              const isStory = link.name === 'Story mode';
              
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-xs tracking-widest uppercase transition-colors duration-300 flex items-center gap-1 ${
                    isStory 
                      ? 'text-[#D91F1F] font-semibold border border-[#D91F1F]/20 px-3 py-1 rounded-full hover:bg-[#D91F1F]/5 animate-pulse'
                      : isActive 
                        ? 'text-[#D91F1F] font-semibold' 
                        : 'text-coffee/80 hover:text-[#D91F1F]'
                  }`}
                >
                  {isStory && <Sparkles className="w-3 h-3 text-[#D91F1F]" />}
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4 md:space-x-5">
            {/* Search Toggle */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="text-coffee hover:text-[#D91F1F] transition-colors p-1"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Link */}
            <Link
              to="/dashboard"
              className="relative text-coffee hover:text-[#D91F1F] transition-colors p-1"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D91F1F] text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link
              to="/cart"
              className="relative text-coffee hover:text-[#D91F1F] transition-colors p-1"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D91F1F] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {totalCartItems}
                </span>
              )}
            </Link>

            {/* User Account / Login */}
            <Link
              to="/dashboard"
              className="hidden md:flex items-center space-x-1 border border-coffee/20 hover:border-coffee px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-coffee hover:text-[#D91F1F] hover:border-[#D91F1F]/40 transition-all duration-300"
            >
              <User className="w-3.5 h-3.5" />
              <span>{user ? 'DASHBOARD' : 'LOGIN'}</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-coffee hover:text-[#D91F1F] transition-colors p-1"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Full-Screen Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#FFF9F5]/98 backdrop-blur-md flex items-center justify-center p-6"
          >
            <button
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-8 right-8 text-coffee hover:text-[#D91F1F] transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            <motion.form
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onSubmit={handleSearchSubmit}
              className="w-full max-w-2xl text-center"
            >
              <h2 className="font-playfair text-3xl md:text-4xl text-[#3B2418] mb-8 font-bold">
                What notes are you seeking?
              </h2>
              <div className="relative border-b-2 border-coffee/30 focus-within:border-[#D91F1F] transition-colors pb-4 flex items-center">
                <input
                  type="text"
                  placeholder="Search by flavor, origin, name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-coffee placeholder-coffee/40 text-xl md:text-3xl w-full focus:outline-none pr-10 font-light"
                  autoFocus
                />
                <button type="submit" className="text-[#D91F1F] hover:text-[#3B2418] transition-colors">
                  <Search className="w-8 h-8" />
                </button>
              </div>
              <p className="text-coffee/50 text-xs mt-4 tracking-widest uppercase">
                Press Enter to Search
              </p>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed inset-y-0 right-0 w-full max-w-sm z-40 bg-[#FFF9F5] border-l border-coffee/10 flex flex-col justify-between p-8 shadow-2xl pt-24"
          >
            <div className="flex flex-col space-y-5">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path || (link.path.includes('story') && location.search.includes('story'));
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-sm tracking-widest uppercase font-medium transition-colors hover:text-[#D91F1F] ${
                      isActive ? 'text-[#D91F1F]' : 'text-coffee'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="border-t border-coffee/10 pt-5">
                <Link
                  to="/dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-2 text-[#D91F1F] tracking-widest uppercase font-semibold text-sm"
                >
                  <User className="w-4 h-4" />
                  <span>DASHBOARD</span>
                </Link>
              </div>
            </div>

            <div className="text-coffee/40 text-xs tracking-wider border-t border-coffee/10 pt-5">
              <span 
                className="text-[#D91F1F] font-sans font-black text-xl tracking-tighter select-none block mb-1"
                style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}
              >
                KOFYCA
              </span>
              <p>© 2026 Kofyca. All Rights Reserved.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
