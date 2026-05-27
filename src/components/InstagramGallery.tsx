/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Instagram, Heart, Sparkles } from 'lucide-react';
import { INSTAGRAM_POSTS } from '../data';

export default function InstagramGallery() {
  return (
    <section id="lookbook-gallery" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5 bg-[#0F0F0F] text-center">
      
      <span className="text-[10px] font-mono tracking-[0.3em] text-[#D4AF37] uppercase block mb-2 font-semibold flex justify-center items-center space-x-1">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
        <span>SocialLookbook Feed</span>
      </span>
      <h2 className="text-2xl sm:text-4xl font-sans tracking-widest text-white uppercase font-black mb-4">
        #DMMTEXTILES ON STAGE
      </h2>
      <div className="w-16 h-[1.5px] bg-[#D4AF37] mx-auto mb-10" />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {INSTAGRAM_POSTS.map((post) => (
          <motion.a
            key={post.id}
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.5 }}
            className="group relative block aspect-square bg-[#1A1A1A] border border-white/5 overflow-hidden"
          >
            {/* Lookbook Shot cover */}
            <img 
              src={post.image} 
              alt="Editorial lookbook tag" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-[1500ms] group-hover:scale-105" 
            />
            
            {/* Visual Hover filter */}
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-4">
              <Instagram className="w-6 h-6 text-white mb-2 transform scale-75 group-hover:scale-100 transition-transform duration-500" />
              <div className="flex items-center space-x-1.5 text-white/95 text-xs font-mono font-bold">
                <Heart className="w-3.5 h-3.5 text-red-500 fill-current" />
                <span>{post.likes}</span>
              </div>
              <span className="text-[9px] font-mono text-[#D4AF37] tracking-widest uppercase mt-2.5">
                {post.tag}
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
