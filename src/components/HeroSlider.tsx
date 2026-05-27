/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Volume2, Sparkles, Sliders } from 'lucide-react';

interface HeroSliderProps {
  onExploreClick: () => void;
}

export default function HeroSlider({ onExploreClick }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slides = [
    {
      title: "OBSIDIAN MONOCHROME",
      subtitle: "CHAPTER I • ATELIER CONCEPT",
      description: "Structured wool outer-blankets, fluid Italian silk plackets, and bespoke pleat designs crafted in deep black silhouettes representing true authority.",
      image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=1600",
      accent: "ATELIER COUTURE"
    },
    {
      title: "BELGIAN SUMMER LINENS",
      subtitle: "CHAPTER II • RAW ESSENCE",
      description: "Organic Belgian-cultivated flax fibers spun into breathable luxurious double-washed resort shirts. Designed for relaxed drapes and absolute comfort.",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1600",
      accent: "100% ORGANIC LINEN"
    },
    {
      title: "ARCHITECTURE TAILORING",
      subtitle: "CHAPTER III • FLUID DRAPE",
      description: "Deep front-set pleats and structured side adjusters create continuous elegant vertical lines down the trousers. Crafted for modern luxury expression.",
      image: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=1600",
      accent: "ITALIAN STRUCTURE"
    }
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section id="hero-slider-section" className="relative h-[85vh] w-full overflow-hidden bg-[#070707] border-b border-white/5">
      
      {/* Immersive Slide Images with parallax effect and overlay gradients */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            {/* Immersive background image with high-contrast overlay */}
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-[10000ms] ease-out select-none scale-102"
              style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
            />
            {/* Modern glassmorphism dark gradient filters */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/45 to-black/95" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-black/40" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Captions Container */}
      <div className="absolute inset-0 z-10 flex items-center justify-start px-4 sm:px-12 md:px-24">
        <div className="max-w-xl text-left">
          
          {/* Accent Label */}
          <motion.div 
            key={`accent-${currentSlide}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center space-x-2 bg-[#D4AF37]/10 border border-[#D4AF37]/35 px-3.5 py-1 mb-5"
          >
            <Sparkles className="w-3 h-3 text-[#D4AF37] animate-pulse" />
            <span className="text-[9px] font-mono tracking-[0.3em] text-[#D4AF37] font-semibold uppercase">
              {slides[currentSlide].accent}
            </span>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            key={`sub-${currentSlide}`}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-[11px] font-mono tracking-[0.3em] text-white/50 mb-3"
          >
            {slides[currentSlide].subtitle}
          </motion.p>

          {/* Large Title */}
          <motion.h1
            key={`title-${currentSlide}`}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-3xl sm:text-5xl lg:text-6xl italic leading-tight mb-5 text-white tracking-tight"
            style={{ fontFamily: 'Georgia, serif', textShadow: "0 4px 24px rgba(0,0,0,0.9)" }}
          >
            {slides[currentSlide].title}
          </motion.h1>

          {/* Description */}
          <motion.p
            key={`desc-${currentSlide}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-xs sm:text-sm font-sans tracking-wide text-white/60 font-light leading-relaxed mb-8 border-l border-[#D4AF37] pl-4"
          >
            {slides[currentSlide].description}
          </motion.p>

          {/* Premium Call to Action */}
          <motion.div
            key={`cta-${currentSlide}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <button
              id="hero-explore-btn"
              onClick={onExploreClick}
              className="relative group overflow-hidden bg-[#D4AF37] px-8 py-4 cursor-pointer text-[#0F0F0F] text-[10px] font-mono tracking-[0.25em] font-bold uppercase transition-all duration-300 hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]"
            >
              <span className="relative z-10">EXPLORE THE ART</span>
              <span className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out z-0 opacity-20" />
            </button>
            <button
              id="hero-catalogs-btn"
              onClick={onExploreClick}
              className="border border-white/20 bg-black/40 hover:bg-white hover:text-[#0F0F0F] hover:border-white text-white px-7 py-4 text-[10px] font-mono tracking-[0.25em] uppercase font-semibold transition-all duration-300 backdrop-blur-sm"
            >
              Couture Book
            </button>
          </motion.div>
        </div>
      </div>

      {/* Manual Indicators & controls */}
      <div className="absolute right-4 bottom-8 sm:right-12 z-20 flex items-center space-x-6">
        {/* Toggle Slideshow button */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="text-white/40 hover:text-white transition-colors flex items-center space-x-2 font-mono text-[9px] tracking-[0.2em] uppercase"
        >
          <div className="w-2 h-2 rounded-full bg-[#D4AF37]" style={{ animation: isPlaying ? "ping 1.5s infinite" : "none" }} />
          <span>{isPlaying ? 'Auto Active' : 'Hold'}</span>
        </button>

        {/* Previous Button */}
        <button
          onClick={prevSlide}
          className="p-2 border border-white/10 hover:border-[#D4AF37] text-white/70 hover:text-white transition-all bg-black/40"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Current indicators count */}
        <div className="flex items-center space-x-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-[3px] transition-all duration-500 ${idx === currentSlide ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-white/20'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="p-2 border border-white/10 hover:border-[#D4AF37] text-white/70 hover:text-white transition-all bg-black/40"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom overlay indicator */}
      <div className="absolute left-6 sm:left-12 bottom-8 z-20 pointer-events-none hidden sm:block">
        <span className="text-[10px] font-mono tracking-[0.3em] text-white/30 uppercase">
          STYLING FOR BOUTIQUE COUTURE ECOMMERCE REDESIGN • DMM TEXTILES
        </span>
      </div>
    </section>
  );
}
