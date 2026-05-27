/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Star, ShoppingBag, Truck, ShieldCheck, RefreshCw, Scissors } from 'lucide-react';
import { Product } from '../types';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, size: string) => void;
}

export default function QuickViewModal({
  product,
  isOpen,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isAdding, setIsAdding] = useState(false);

  if (!product) return null;

  // Sync size safely
  const handleSizeClick = (size: string) => {
    setSelectedSize(size);
  };

  const handleAddClick = () => {
    setIsAdding(true);
    onAddToCart(product, selectedSize);
    setTimeout(() => {
      setIsAdding(false);
      onClose();
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop Overlay with blur glass effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#070707]/90 backdrop-blur-md"
          />

          {/* Modal Layout Frame with modern gold lighting details */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="relative w-full max-w-4xl bg-[#121212] border border-[#D4AF37]/30 shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden z-10 max-h-[90vh] overflow-y-auto"
          >
            
            {/* Close Circle Button */}
            <button
              id="close-quickview-btn"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 border border-white/10 text-white/50 hover:text-white hover:border-white hover:rotate-90 transition-all outline-none"
              aria-label="Close details"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-10">
              
              {/* Image Carousel Showcase left */}
              <div className="flex flex-col space-y-4">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1A1A1A] border border-white/5">
                  <motion.img
                    key={activeImageIdx}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    src={product.images[activeImageIdx] || product.images[0]}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                  
                  {/* Floating Discount Badge */}
                  {product.originalPrice > product.price && (
                    <div className="absolute top-4 left-4 bg-red-600 text-[10px] font-mono tracking-widest text-white px-3 py-1 font-bold uppercase rounded-0">
                      -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% REDUCTION
                    </div>
                  )}
                </div>

                {/* Thumbnails list */}
                {product.images.length > 1 && (
                  <div className="flex space-x-3">
                    {product.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIdx(idx)}
                        className={`w-20 aspect-[3/4] border overflow-hidden transition-all duration-300 relative ${
                          idx === activeImageIdx 
                            ? 'border-[#D4AF37] scale-102 ring-1 ring-[#D4AF37]' 
                            : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
                        }`}
                      >
                        <img 
                          src={img} 
                          alt={`${product.name} detail view ${idx + 1}`} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover" 
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Info right */}
              <div className="flex flex-col justify-between text-left">
                <div className="space-y-4">
                  
                  {/* Meta Label */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-[0.3em] text-[#D4AF37] uppercase font-bold">
                      DMM TEXTILES • {product.category}
                    </span>
                    <div className="flex items-center space-x-1.5">
                      <Star className="w-3.5 h-3.5 text-[#D4AF37] fill-current" />
                      <span className="text-xs font-mono text-white/90 font-bold">{product.rating}</span>
                      <span className="text-[10px] font-mono text-white/40">({product.reviewsCount} reviews)</span>
                    </div>
                  </div>

                  {/* Product Title */}
                  <h2 className="text-xl sm:text-2xl font-sans tracking-wide text-white uppercase font-black leading-tight">
                    {product.name}
                  </h2>

                  {/* Price Block */}
                  <div className="flex items-baseline space-x-4">
                    <span className="text-2xl font-sans text-[#D4AF37] font-black tracking-wide">
                      ₹{product.price.toLocaleString()}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-sm font-sans text-white/30 line-through tracking-wider">
                        ₹{product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <div className="w-full h-[1px] bg-white/5" />

                  {/* Editorial Description */}
                  <p className="text-xs sm:text-[13px] font-sans tracking-wide text-white/75 font-light leading-relaxed">
                    {product.description}
                  </p>

                  {/* Size Guide Setup */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-[10.5px] font-mono text-white/50 tracking-widest uppercase">
                      <span>Select Couture Sizing</span>
                      <button
                        onClick={() => alert("Sizing assist: fits true to chest metrics. Double pleated trousers drape loose.")}
                        className="text-[#D4AF37] hover:underline flex items-center space-x-1 cursor-pointer font-semibold"
                      >
                        <Scissors className="w-3 h-3 text-[#D4AF37]" />
                        <span>Sizing Fitting Assist</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => handleSizeClick(size)}
                          className={`text-xs font-mono py-2.5 rounded-none border transition-all text-center uppercase cursor-pointer ${
                            selectedSize === size
                              ? 'bg-[#D4AF37] text-[#0F0F0F] border-[#D4AF37] font-bold shadow-[0_0_15px_rgba(212,175,55,0.35)]'
                              : 'bg-transparent text-white/70 border-white/10 hover:border-white/30'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Benefit highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/5 text-[11px] font-sans text-white/60 tracking-wider">
                    <div className="flex items-center space-x-2.5">
                      <Truck className="w-4.5 h-4.5 text-[#D4AF37] flex-shrink-0" />
                      <span>Complimentary Couture Handoff Sizing</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <ShieldCheck className="w-4.5 h-4.5 text-[#D4AF37] flex-shrink-0" />
                      <span>100% Traceable Textile Certification Code</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <RefreshCw className="w-4.5 h-4.5 text-[#D4AF37] flex-shrink-0" />
                      <span>Complimentary 14-Day Concierge Return</span>
                    </div>
                  </div>
                </div>

                {/* Instant Actions bottom */}
                <div className="flex space-x-4 mt-8">
                  <button
                    id="quickview-add-cart-btn"
                    onClick={handleAddClick}
                    className={`flex-1 py-4 text-[11px] font-mono tracking-[0.25em] font-bold uppercase transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer ${
                      isAdding 
                        ? 'bg-green-600 text-white' 
                        : 'bg-[#D4AF37] hover:bg-white text-black hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]'
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{isAdding ? "ADDED IN ATELIER BOX LIST" : `ADD TO SECURE CART (${selectedSize})`}</span>
                  </button>

                  <button
                    onClick={() => onToggleWishlist(product.id)}
                    className={`px-4 border text-center transition-colors flex items-center justify-center cursor-pointer ${
                      isWishlisted 
                        ? 'border-red-500 bg-red-500/10 text-red-500' 
                        : 'border-white/10 text-white/70 hover:text-red-500 hover:border-red-500/50'
                    }`}
                    aria-label="Add to Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>

              </div>

            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
