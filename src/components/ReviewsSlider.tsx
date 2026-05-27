/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { REVIEWS } from '../data';

export default function ReviewsSlider() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % REVIEWS.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const nextReview = () => {
    setActiveIdx((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setActiveIdx((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section id="reviews-section" className="py-24 bg-[#0A0A0A] border-y border-white/5 relative overflow-hidden">
      
      {/* Visual background accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        
        {/* Quote Symbol */}
        <div className="flex justify-center mb-8">
          <Quote className="w-10 h-10 text-[#D4AF37] opacity-65 animate-pulse" />
        </div>

        <span className="text-[10px] font-mono tracking-[0.3em] text-[#D4AF37] uppercase block mb-3 font-semibold">
          CLIENTELE FEEDBACK
        </span>
        <h2 className="text-2xl sm:text-3xl font-sans tracking-wide text-white uppercase font-black mb-10">
          HEARD AT THE ATELIER
        </h2>

        {/* Dynamic transition quote review */}
        <div className="min-h-[170px] relative flex flex-col items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center max-w-2xl"
            >
              {/* Stars rating */}
              <div className="flex space-x-1 mb-5 justify-center">
                {Array.from({ length: REVIEWS[activeIdx].rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#D4AF37] fill-current" />
                ))}
              </div>

              {/* Review Text */}
              <p 
                className="text-sm sm:text-lg tracking-wide text-white/90 font-light leading-relaxed italic mb-6"
                style={{ fontFamily: "Georgia, serif" }}
              >
                "{REVIEWS[activeIdx].text}"
              </p>

              {/* Custom specs */}
              <div className="flex flex-col items-center">
                <span className="text-[11px] font-mono tracking-widest text-[#D4AF37] uppercase font-bold">
                  {REVIEWS[activeIdx].user}
                </span>
                <span className="text-[9.5px] font-mono text-white/30 tracking-widest uppercase mt-0.5">
                  Verified Client • Purchased "{REVIEWS[activeIdx].item}"
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Arrow Navigation */}
        <div className="flex justify-center items-center space-x-6 mt-10">
          <button
            onClick={prevReview}
            className="p-2 text-white/40 hover:text-white hover:border-[#D4AF37] border border-white/10 rounded-none transition-all cursor-pointer bg-black/40"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-4.5 h-4.5" />
          </button>
          
          <div className="flex space-x-2">
            {REVIEWS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${idx === activeIdx ? 'bg-[#D4AF37] scale-125' : 'bg-white/20'}`}
                aria-label={`Go to slide review ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextReview}
            className="p-2 text-white/40 hover:text-white hover:border-[#D4AF37] border border-white/10 rounded-none transition-all cursor-pointer bg-black/40"
            aria-label="Next Review"
          >
            <ChevronRight className="w-4.5 h-4.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
