/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Navigation, Scissors, ShieldCheck, Sparkles } from 'lucide-react';
import { TRUST_BADGES } from '../data';

export default function LuxuryBenefits() {
  const iconMap: { [key: string]: any } = {
    Navigation,
    Scissors,
    ShieldCheck,
    Sparkles
  };

  return (
    <section id="benefits-section" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5 bg-[#0F0F0F] relative">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {TRUST_BADGES.map((badge, idx) => {
          const IconComponent = iconMap[badge.icon] || Sparkles;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="flex flex-col items-start text-left p-6 bg-[#141414] border border-white/5 transition-all hover:border-[#D4AF37]/30 hover:shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
            >
              <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/30 text-[#D4AF37] mb-5">
                <IconComponent className="w-5 h-5" />
              </div>
              <h3 className="text-xs font-mono tracking-[0.2em] text-white uppercase font-bold mb-2">
                {badge.title}
              </h3>
              <p className="text-[11.5px] font-sans text-white/50 tracking-wide font-light leading-relaxed">
                {badge.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
