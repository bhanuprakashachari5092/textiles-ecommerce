/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ShoppingCart, Expand, Eye, Star, Check } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: any;
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, size: string) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView
}: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [hovered, setHovered] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [wishlistPop, setWishlistPop] = useState(false);

  // Calculate percentage discount
  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlistPop(true);
    onToggleWishlist(product.id);
    setTimeout(() => setWishlistPop(false), 600);
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAdding(true);
    onAddToCart(product, selectedSize);
    setTimeout(() => setIsAdding(false), 1200);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col bg-[#141414] border border-white/5 transition-all duration-300 overflow-hidden"
      style={{
        boxShadow: hovered && product.glowColor
          ? `0 10px 40px -15px ${product.glowColor}, 0 0 50px -10px ${product.glowColor}`
          : 'none'
      }}
    >
      {/* Top Media Container Container */}
      <div 
        onClick={() => onQuickView(product)}
        className="relative aspect-[3/4] w-full bg-[#1A1A1A] cursor-pointer overflow-hidden pb-4"
      >
        {/* Double Image Fades on Catalog Hover */}
        <div className="absolute inset-0">
          <img
            src={product.images[0]}
            alt={product.name}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover object-center transition-all duration-[2000ms] ${
              hovered && product.images[1] ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
            }`}
            loading="lazy"
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={`${product.name} detail view`}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-[2000ms] ${
                hovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          )}
        </div>

        {/* Minimal Dark overlay overlay */}
        <div className="absolute inset-0 bg-black/10 group-hover:bg-gradient-to-t group-hover:from-black/70 group-hover:via-black/20 group-hover:to-transparent transition-all duration-500" />

        {/* Floating premium badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col space-y-2">
          {discountPercent > 0 && (
            <span className="bg-red-600 text-[9px] font-mono tracking-widest text-white px-2.5 py-1 font-bold uppercase rounded-0">
              {discountPercent}% Atelier Off
            </span>
          )}
          {product.stock <= 8 && product.stock > 0 && (
            <span className="bg-[#D4AF37]/90 text-[8px] font-mono tracking-widest text-[#0F0F0F] px-2 py-0.5 font-extrabold uppercase rounded-0">
              Only {product.stock} left
            </span>
          )}
          {product.stock === 0 && (
            <span className="bg-zinc-800 text-[8.5px] font-mono tracking-widest text-white/50 px-2.5 py-1 uppercase rounded-0">
              SOLD OUT
            </span>
          )}
        </div>

        {/* Glassmorphism Action Overlay Buttons */}
        <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
          <motion.button
            onClick={handleWishlistClick}
            className={`w-8.5 h-8.5 rounded-full flex items-center justify-center backdrop-blur-md border outline-none cursor-pointer transition-all ${
              isWishlisted 
                ? 'bg-red-500 border-red-500 text-white' 
                : 'bg-black/50 border-white/10 text-white/70 hover:text-red-500 hover:border-red-500/50'
            }`}
            animate={{ scale: wishlistPop ? [1, 1.4, 0.9, 1.1, 1] : 1 }}
            transition={{ duration: 0.5 }}
            aria-label="Add to Wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </motion.button>

          <button
            onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
            className="w-8.5 h-8.5 rounded-full flex items-center justify-center bg-black/50 border border-white/10 text-white/70 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 backdrop-blur-md outline-none cursor-pointer transition-all"
            aria-label="Quick zoom product"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Size Selection Pill Tray - Slides up neatly on hover */}
        {product.stock > 0 && (
          <div className="absolute bottom-4 inset-x-4 z-20 transition-all duration-500 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 hidden sm:block">
            <div className="bg-black/85 backdrop-blur-md border border-white/10 p-2.5 rounded-sm">
              <span className="text-[7.5px] font-mono tracking-[0.25em] text-white/40 block mb-1.5 uppercase font-medium">
                Atelier Sizing Fit Setup
              </span>
              <div className="flex space-x-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setSelectedSize(size); }}
                    className={`flex-1 text-[9px] font-mono py-1 rounded-none border transition-all text-center uppercase cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#D4AF37] text-[#0F0F0F] border-[#D4AF37] font-bold shadow-[0_0_10px_rgba(212,175,55,0.4)]'
                        : 'bg-transparent text-white/70 border-white/10 hover:border-white/40'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Info Content Section with customized layout spacing */}
      <div className="p-5 flex flex-col flex-1 border-t border-white/5 bg-[#0D0D0D]">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[8.5px] font-mono text-[#D4AF37] tracking-[0.25em] uppercase font-semibold">
            DMM {product.category}
          </span>
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 text-[#D4AF37] fill-current" />
            <span className="text-[10px] font-mono text-white/70 font-bold">{product.rating}</span>
          </div>
        </div>

        {/* Product Title */}
        <h3 
          onClick={() => onQuickView(product)}
          className="text-xs sm:text-[13.5px] font-sans tracking-widest text-white/95 font-medium mb-3 hover:text-[#D4AF37] cursor-pointer transition-all uppercase leading-tight line-clamp-2 min-h-[2.5em]"
        >
          {product.name}
        </h3>

        {/* Pricing Layout */}
        <div className="flex items-center space-x-3.5 mb-5">
          <span className="text-sm font-sans tracking-wide text-white font-extrabold">
            ₹{product.price.toLocaleString()}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-xs font-sans tracking-wide text-white/30 line-through">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Mobile-only size selector */}
        {product.stock > 0 && (
          <div className="flex items-center space-x-1.5 mb-4 sm:hidden justify-between">
            <span className="text-[8px] font-mono text-white/30 tracking-widest uppercase">Size:</span>
            <div className="flex space-x-1.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={(e) => { e.stopPropagation(); setSelectedSize(size); }}
                  className={`w-6 h-6 text-[8px] font-mono rounded-none border text-center transition-all ${
                    selectedSize === size
                      ? 'bg-[#D4AF37] text-[#0F0F0F] border-[#D4AF37] font-bold'
                      : 'bg-transparent text-white/60 border-white/10'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Elegant Animated Add to Cart Button */}
        <div className="mt-auto">
          {product.stock > 0 ? (
            <button
              id={`add-to-cart-btn-${product.id}`}
              onClick={handleAddToCartClick}
              disabled={isAdding}
              className={`w-full group/btn relative overflow-hidden py-3 text-[10px] font-mono tracking-[0.25em] uppercase transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer ${
                isAdding 
                  ? 'bg-green-600 text-white shadow-[0_0_15px_rgba(34,197,94,0.3)]' 
                  : 'bg-transparent text-white hover:text-black border border-white/10 hover:border-white'
              }`}
            >
              {/* Gold backing filler sliding in on hover */}
              {!isAdding && (
                <span className="absolute inset-0 bg-white scale-x-0 group-hover/btn:scale-x-100 origin-left transition-transform duration-500 ease-out z-0" />
              )}
              
              <div className="relative z-10 flex items-center justify-center space-x-2">
                {isAdding ? (
                  <>
                    <Check className="w-3.5 h-3.5 animate-bounce" />
                    <span>ADDED TO BAG • SIZE {selectedSize}</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-3.5 h-3.5 group-hover/btn:rotate-12 transition-transform duration-300" />
                    <span>SECURE CART ADDED ({selectedSize})</span>
                  </>
                )}
              </div>
            </button>
          ) : (
            <button
              disabled
              className="w-full bg-[#1A1A1A] text-white/20 border border-white/5 py-3 text-[10px] font-mono tracking-[0.25em] uppercase flex items-center justify-center cursor-not-allowed"
            >
              SOLD OUT ATELIER
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
