/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, User, ShieldCheck, Sparkles, LogOut, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

interface NavbarProps {
  wishlistCount: number;
  cartCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAuth: () => void;
  onOpenDashboard: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: any;
  onLogout: () => void;
  products: Product[];
  onOpenQuickView: (product: Product) => void;
}

export default function Navbar({
  wishlistCount,
  cartCount,
  onOpenCart,
  onOpenWishlist,
  onOpenAuth,
  onOpenDashboard,
  activeTab,
  setActiveTab,
  user,
  onLogout,
  products,
  onOpenQuickView
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch real-time suggestions from API
  useEffect(() => {
    if (searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await fetch('/api/ai/search-suggestions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: searchQuery })
        });
        const data = await res.json();
        setSuggestions(data.suggestions || []);
      } catch (err) {
        // Fallback local matching
        const filtered = products
          .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
          .map(p => ({ productId: p.id, name: p.name, category: p.category, price: p.price }));
        setSuggestions(filtered);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [searchQuery, products]);

  const handleSuggestionClick = (prodId: string) => {
    const p = products.find(prod => prod.id === prodId);
    if (p) {
      onOpenQuickView(p);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed left-0 w-full z-40 transition-all duration-500 ${
          scrolled 
            ? 'top-0 bg-black/80 backdrop-blur-xl border-b border-white/10 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.6)]' 
            : 'top-10 bg-black/30 backdrop-blur-xl py-6 border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo - DMM TEXTILES */}
          <div className="flex items-center space-x-2">
            <button 
              id="brand-logo-btn"
              onClick={() => setActiveTab('home')}
              className="group flex flex-col items-start cursor-pointer transition-transform duration-300"
            >
              <div className="flex items-baseline space-x-1">
                <span className="text-xl sm:text-2xl font-sans tracking-[0.2em] font-extrabold text-white group-hover:text-[#D4AF37] transition-all">
                  DMM
                </span>
                <span className="text-[9px] font-mono tracking-[0.4em] text-[#D4AF37] font-semibold uppercase">
                  TEXTILES
                </span>
              </div>
              <span className="text-[7.5px] font-mono tracking-[0.45em] text-white/40 group-hover:text-white/70 transition-colors">
                PURE ECO TEXTILES
              </span>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              id="nav-home"
              onClick={() => setActiveTab('home')}
              className={`text-xs font-mono tracking-[0.25em] transition-all relative py-1 uppercase ${
                activeTab === 'home' ? 'text-[#D4AF37] font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              Collection
              {activeTab === 'home' && (
                <motion.div layoutId="navUnderline" className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4AF37]" />
              )}
            </button>
            <button
              id="nav-ai-stylist"
              onClick={() => setActiveTab('stylist')}
              className={`text-xs font-mono tracking-[0.25em] transition-all relative py-1 uppercase flex items-center space-x-1 ${
                activeTab === 'stylist' ? 'text-[#D4AF37] font-bold' : 'text-white/60 hover:text-[#D4AF37]'
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#D4AF37] animate-pulse" />
              <span>AI Stylist</span>
              {activeTab === 'stylist' && (
                <motion.div layoutId="navUnderline" className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4AF37]" />
              )}
            </button>
            <button
              id="nav-dashboard"
              onClick={() => {
                if (user) {
                  setActiveTab('dashboard');
                } else {
                  onOpenAuth();
                }
              }}
              className={`text-xs font-mono tracking-[0.25em] transition-all relative py-1 uppercase ${
                activeTab === 'dashboard' ? 'text-[#D4AF37] font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              Orders & Track
              {activeTab === 'dashboard' && (
                <motion.div layoutId="navUnderline" className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4AF37]" />
              )}
            </button>
            <button
              id="nav-admin"
              onClick={() => setActiveTab('admin')}
              className={`text-xs font-mono tracking-[0.15em] transition-all relative py-1 border border-[#D4AF37]/30 px-3 py-1 rounded-sm flex items-center space-x-1 ${
                activeTab === 'admin' ? 'bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]' : 'text-white/50 hover:text-[#D4AF37] hover:border-[#D4AF37]'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span className="uppercase text-[10px]">Atelier Dock</span>
            </button>
          </nav>

          {/* Action Icons */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Realtime Search Button */}
            <button
              id="search-toggle-btn"
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-1.5 rounded-full text-white/70 hover:text-[#D4AF37] transition-all hover:bg-white/5"
              aria-label="Search Catalog"
            >
              <Search className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
            </button>

            {/* Wishlist Button with Indicator */}
            <button
              id="wishlist-toggle-btn"
              onClick={onOpenWishlist}
              className="p-1.5 rounded-full text-white/70 hover:text-red-500 transition-all hover:bg-white/5 relative"
              aria-label="Wishlist items"
            >
              <Heart className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              <AnimatePresence>
                {wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-0 right-0 w-4 h-4 rounded-full bg-red-500 text-[9px] font-sans font-bold text-white flex items-center justify-center border border-[#0F0F0F]"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Shopping Bag Button with Cart Count */}
            <button
              id="cart-toggle-btn"
              onClick={onOpenCart}
              className="p-1.5 rounded-full text-white/70 hover:text-[#D4AF37] transition-all hover:bg-white/5 relative"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    id="cart-badge-count"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-0 right-0 w-4 h-4 rounded-full bg-[#D4AF37] text-[9px] font-sans font-bold text-[#0F0F0F] flex items-center justify-center border border-[#0F0F0F]"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Profile Menu / Authentication trigger */}
            <div className="relative">
              {user ? (
                <div className="flex items-center space-x-2">
                  <button
                    id="profile-dropdown-btn"
                    onClick={onOpenDashboard}
                    className="flex items-center space-x-2 text-white/80 hover:text-[#D4AF37] text-xs font-mono group"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] font-bold text-[10px] group-hover:bg-[#D4AF37]/20 transition-all uppercase">
                      {user.fullName.substring(0, 2)}
                    </div>
                    <span className="hidden sm:inline-block max-w-[80px] truncate text-[10px] uppercase tracking-wide">
                      {user.fullName}
                    </span>
                  </button>
                  <button
                    id="logout-btn"
                    onClick={onLogout}
                    title="Sign Out"
                    className="p-1.5 text-white/40 hover:text-red-500 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  id="auth-trigger-btn"
                  onClick={onOpenAuth}
                  className="p-1.5 rounded-full text-white/70 hover:text-[#D4AF37] transition-all hover:bg-white/5 flex items-center space-x-1"
                >
                  <User className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Real-time search overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              id="search-overlay"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-[#121212]/95 border-b border-white/5 p-6 shadow-[0_15px_30px_rgba(0,0,0,0.8)] z-30 backdrop-blur-md"
            >
              <div className="max-w-3xl mx-auto relative">
                <input
                  id="search-input"
                  type="text"
                  placeholder="SEARCH DENSE WOOL BLAZERS, SILK ATELIER SHIRTS, CASHMERE SWEATERS..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#1A1A1A] text-white text-xs tracking-[0.15em] placeholder-white/30 border border-[#D4AF37]/20 focus:border-[#D4AF37] outline-none px-4 py-3.5 pr-12 font-mono uppercase rounded-0"
                  autoFocus
                />
                <button
                  id="clear-search-btn"
                  onClick={() => { setSearchQuery(''); setSearchOpen(false); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white font-mono text-xs uppercase"
                >
                  ESC
                </button>

                {/* Real-time autocomplete suggestions suggestions box with gold glows */}
                {suggestions.length > 0 && (
                  <motion.div 
                    id="search-suggestions-box"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 bg-[#171717] border border-[#D4AF37]/30 divide-y divide-white/5 rounded-sm max-h-[300px] overflow-y-auto"
                  >
                    <div className="p-2.5 bg-[#0F0F0F] text-[9px] font-mono text-[#D4AF37] tracking-[0.2em] font-semibold uppercase flex justify-between items-center">
                      <span>Smart AI Suggestions Matches</span>
                      <span className="flex items-center space-x-1"><Sparkles className="w-3 h-3 text-[#D4AF37]" /><span>INTELLIGENT</span></span>
                    </div>
                    {suggestions.map((item) => (
                      <button
                        key={item.productId}
                        onClick={() => handleSuggestionClick(item.productId)}
                        className="w-full flex justify-between items-center px-4 py-3 hover:bg-[#D4AF37]/10 text-left cursor-pointer transition-all border-l-2 border-transparent hover:border-l-[#D4AF37]"
                      >
                        <div className="flex flex-col">
                          <span className="text-[11px] font-mono tracking-widest text-white/95 uppercase font-medium">{item.name}</span>
                          <span className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-[0.2em] mt-0.5">{item.category}</span>
                        </div>
                        <div className="flex items-center text-white font-sans text-xs tracking-wider space-x-2 font-semibold">
                          <span>₹{item.price.toLocaleString()}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-white/40" />
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}

                {searchQuery.length > 1 && suggestions.length === 0 && (
                  <div className="mt-4 p-4 text-center text-xs font-mono text-white/40 tracking-widest uppercase">
                    No pristine catalog matches found for "{searchQuery}". Try "Blazer", "Silk", "Linen" or "Cashmere".
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Spacing element to prevent overlapping in dev window */}
      <div className={`transition-all duration-500 w-full ${scrolled ? 'h-16' : 'h-[116px]'}`} />
    </>
  );
}
