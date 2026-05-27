/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, ArrowRight, Instagram, Facebook, ShieldCheck, MailCheck } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer id="atelier-footer" className="bg-[#070707] border-t border-white/5 pt-20 pb-8 text-left relative z-10 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Logo Brand information */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex flex-col">
              <span className="text-2xl font-sans tracking-[0.2em] font-extrabold text-white">DMM</span>
              <span className="text-[10px] font-mono tracking-[0.4em] text-[#D4AF37] font-semibold uppercase mt-0.5">
                TEXTILES
              </span>
              <span className="text-[8px] font-mono tracking-[0.45em] text-white/40 uppercase mt-1">
                PURE ECO TEXTILES
              </span>
            </div>
            <p className="text-xs font-sans tracking-wide text-white/50 leading-relaxed max-w-sm">
              An architect of pristine textile lines and premium modern minimalist wardrobe collections. Zero compromise on Egyptian cottons, raw Belgian flax, and fluid mulberry silk constructs.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 rounded-full border border-white/10 hover:border-[#D4AF37] text-white/60 hover:text-white flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/10 hover:border-[#D4AF37] text-white/60 hover:text-white flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links columns */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-[11px] font-mono tracking-[0.2em] text-[#D4AF37] font-semibold uppercase">
                COLLECTIONS
              </h4>
              <ul className="space-y-2.5 text-xs font-sans text-white/60 tracking-wider">
                <li><a href="#" className="hover:text-white transition-colors">Monochrome Concept</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Essential Tailoring</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Luxury Organic Linen</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Premium Cozy Knitwear</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-[11px] font-mono tracking-[0.2em] text-[#D4AF37] font-semibold uppercase">
                SUPPORT DESK
              </h4>
              <ul className="space-y-2.5 text-xs font-sans text-white/60 tracking-wider">
                <li><a href="#" className="hover:text-white transition-colors">Couture Sizing Assistance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">White-glove Courier Tracker</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Concierge Exchanges & Returns</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Atelier Certifications Code</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter signup form */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="text-[11px] font-mono tracking-[0.2em] text-[#D4AF37] font-semibold uppercase">
              SUBSCRIBE TO THE LOOKBOOK
            </h4>
            <p className="text-xs font-sans tracking-wide text-white/40 leading-relaxed">
              Inject exclusive chapter announcements, private archive drops, and high-fashion editorial styling guides straight into your credentials.
            </p>

            {subscribed ? (
              <div className="p-4 bg-green-950/20 border border-green-500/30 flex items-center space-x-3 text-green-400 text-xs font-mono tracking-widest uppercase rounded-sm">
                <MailCheck className="w-5 h-5" />
                <span>WELCOME TO THE ATELIER ARCHIVE</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex border-b border-white/20 pb-2">
                <Mail className="w-4 h-4 text-white/30 absolute left-0 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  placeholder="YOUR EMAIL REGISTRATION"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent text-xs text-white placeholder-white/23 border-none outline-none pl-7 pr-12 font-mono uppercase tracking-widest"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-white hover:text-[#D4AF37] transition-colors p-1 flex items-center space-x-1 font-mono text-[9px] uppercase tracking-wider"
                >
                  <span>JOIN</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            <div className="flex items-center space-x-2 text-[10px] font-mono tracking-wider text-white/30">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>SSL SECURED • PRIVATE ENVELOPE CARE</span>
            </div>
          </div>

        </div>

        {/* Bottom credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono tracking-[0.15em] text-white/30 space-y-4 sm:space-y-0">
          <span>
            © 2026 DMM TEXTILES COUTURE. ALL COUTURES RESERVED.
          </span>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">TERMS OF ATELIER CARE</a>
            <a href="#" className="hover:text-white transition-colors">PRIVACY REGISTER</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
