/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles, Trophy, Flame, Shield } from 'lucide-react';

export default function AnnouncementBar() {
  const announcements = [
    { text: "DMM TEXTILES ATELIER ACTIVE", icon: Sparkles },
    { text: "COMPLIMENTARY WHITE-GLOVE DECORATIVE BOX SHIPPING ON ORDERS ABOVE ₹10,000", icon: Trophy },
    { text: "NEW ARRIVALS: OBSIDIAN MONOCHROME DROPPED AT MIDNIGHT", icon: Flame },
    { text: "100% TRACEABLE AND CERTIFIED MULBERRY SILK & BELGIAN LINEN TEXTILES", icon: Shield }
  ];

  return (
    <div id="announcement-bar" className="w-full bg-[#D4AF37] border-b border-[#D4AF37]/30 h-10 flex items-center overflow-hidden relative z-50">
      <div className="flex whitespace-nowrap w-full">
        <motion.div 
          className="flex space-x-12 px-6 items-center text-[10px] font-mono tracking-[0.2em] font-bold text-black"
          animate={{ x: [0, -1000] }}
          transition={{
            repeat: Infinity,
            duration: 35,
            ease: "linear"
          }}
        >
          {/* Repeat multiple times to make continuous seamless scroller */}
          {[...announcements, ...announcements, ...announcements, ...announcements].map((item, idx) => {
            const Icon = item.icon;
            return (
              <span key={idx} className="flex items-center space-x-2">
                <Icon className="w-3.5 h-3.5 text-black animate-pulse" />
                <span className="uppercase">{item.text}</span>
                <span className="text-black/30 font-light mx-4">•</span>
              </span>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
