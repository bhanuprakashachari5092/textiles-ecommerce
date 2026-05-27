/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { CATEGORIES } from '../data';
import { ArrowRight, Sparkles } from 'lucide-react';

interface CategoriesGridProps {
  onSelectCategory: (catId: string) => void;
  selectedCategory: string;
}

export default function CategoriesGrid({ onSelectCategory, selectedCategory }: CategoriesGridProps) {
  return (
    <section id="categories-section" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-12">
      <div className="text-center mb-12">
        <span className="text-[10px] font-mono tracking-[0.3em] text-[#D4AF37] font-semibold uppercase flex justify-center items-center space-x-1.5 mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Atelier Collections</span>
        </span>
        <h2 className="text-2xl sm:text-4xl font-sans tracking-widest text-white uppercase font-extrabold">
          SHOP BY CHAPTER
        </h2>
        <div className="w-16 h-[1.5px] bg-[#D4AF37] mx-auto mt-4" />
        <p className="text-xs text-white/50 tracking-wider font-light mt-3 max-w-md mx-auto">
          Each chapter represents an exploration into singular textile geometries and aesthetic silhouettes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {CATEGORIES.map((cat, idx) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className={`group relative h-[380px] cursor-pointer overflow-hidden border transition-all duration-500 bg-[#121212] ${
                isSelected 
                  ? 'border-[#D4AF37]' 
                  : 'border-white/5 hover:border-[#D4AF37]/50'
              }`}
              onClick={() => onSelectCategory(cat.id === selectedCategory ? 'all' : cat.id)}
            >
              {/* Background cover zoom and parallax */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[1500ms] ease-out group-hover:scale-110 filter brightness-75 contrast-110"
                style={{ backgroundImage: `url(${cat.image})` }}
              />
              
              {/* Dark overlays and color tone changes */}
              <div className="absolute inset-x-0 bottom-0 top-1/3 bg-gradient-to-t from-black via-black/90 to-transparent transition-opacity duration-500 group-hover:via-black/75" />
              <div className="absolute inset-0 bg-[#D4AF37]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

              {/* Text Layout */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-[9px] font-mono text-[#D4AF37] tracking-[0.25em] font-bold mb-1">
                  CHAPTER {idx + 1} • {cat.count} PIECES
                </span>
                <h3 className="text-sm sm:text-base font-sans tracking-widest text-white font-extrabold group-hover:text-[#D4AF37] transition-colors leading-tight uppercase">
                  {cat.name}
                </h3>
                
                {/* Description - reveals fully on hover */}
                <p className="text-[10.5px] font-sans tracking-wide text-white/60 font-light leading-relaxed mt-2.5 max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 overflow-hidden transition-all duration-700 ease-in-out">
                  {cat.description}
                </p>

                {/* Interactive button element */}
                <div className="flex items-center space-x-2 mt-4 text-[#D4AF37] text-[10px] font-mono tracking-[0.2em] uppercase font-bold group-hover:translate-x-1.5 transition-transform duration-300">
                  <span>{isSelected ? 'ACTIVE COLLECTION' : 'EXPLORE ART'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Subtle top indicator bar */}
              <div className={`absolute top-0 left-0 h-[2.5px] bg-[#D4AF37] transition-all duration-500 ${isSelected ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </motion.div>
          );
        })}
      </div>

      {selectedCategory !== 'all' && (
        <div className="mt-8 text-center">
          <button
            onClick={() => onSelectCategory('all')}
            className="text-xs font-mono tracking-[0.2em] text-white/50 hover:text-white uppercase border-b border-white/20 hover:border-white pb-1 transition-all"
          >
            Clear Selected Filter • Show Full Catalog
          </button>
        </div>
      )}
    </section>
  );
}
