/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, User, RefreshCw, Layers } from 'lucide-react';
import { Product } from '../types';

interface ChatbotProps {
  products: Product[];
  onOpenQuickView: (product: Product) => void;
}

interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export default function Chatbot({ products, onOpenQuickView }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: "Greetings. I am your personal DMM TEXTILES AI Stylist advisor. I am here to assist with size guides, design composition pairings, organic textile diagnostics, or recommend custom outfits. How may I refine your style today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat dialog box to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsgText = input;
    setInput('');
    const userMessage: Message = {
      role: 'user',
      text: userMsgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const chatHistory = messages.map(m => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsgText, chatHistory })
      });
      const data = await res.json();
      
      const botMessage: Message = {
        role: 'model',
        text: data.text || "Pardon, my creative lines are currently adjusting. Ask again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      const errorBotMessage: Message = {
        role: 'model',
        text: "My apologies. Sizing algorithms are offline temporarily, but generally, we recommend choosing your standard chest sizing metrics. Organic fibers maintain true fits.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorBotMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="floating-stylist-chatbot" className="fixed bottom-6 right-6 z-40">
      
      {/* Floating Sparkles Bubble Button */}
      <motion.button
        id="chatbot-trigger-bubble"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] flex items-center justify-center text-black shadow-[0_4px_25px_rgba(212,175,55,0.45)] cursor-pointer outline-none relative"
      >
        <AnimatePresence>
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90 }} animate={{ rotate: 0 }} exit={{ rotate: -90 }}>
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div key="open" className="relative">
              <MessageSquare className="w-5.5 h-5.5" />
              <Sparkles className="w-3.5 h-3.5 text-white absolute -top-1.5 -right-1.5 animate-bounce" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Elegant Chat Window Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            className="absolute bottom-18 right-0 w-[90vw] sm:w-[400px] h-[550px] bg-[#121212] border border-[#D4AF37]/40 shadow-[0_15px_50px_rgba(0,0,0,0.85)] rounded-sm flex flex-col justify-between overflow-hidden"
          >
            {/* Header top */}
            <div className="bg-[#0F0F0F] border-b border-white/5 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37]">
                  <Sparkles className="w-4 h-4 text-[#D4AF37] animate-pulse" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-mono tracking-[0.2em] text-white uppercase font-bold">
                    Atelier AI Stylist
                  </h4>
                  <span className="text-[7.5px] font-mono tracking-widest text-[#D4AF37] uppercase">
                    ONLINE • VERIFIED CUSTODIAN ADVISOR
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/40 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages box list area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-[#121212] to-[#0A0A0A]">
              {messages.map((m, idx) => {
                const isUser = m.role === 'user';
                return (
                  <div key={idx} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                    <div className="max-w-[85%] flex space-x-2.5">
                      {!isUser && (
                        <div className="w-6 h-6 rounded-full bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/20 text-[10px] text-[#D4AF37] font-bold flex-shrink-0 font-mono">
                          AI
                        </div>
                      )}
                      <div className="flex flex-col">
                        <div className={`p-3 text-xs font-sans tracking-wide leading-relaxed text-left rounded-sm ${
                          isUser
                            ? 'bg-[#D4AF37] text-black font-medium'
                            : 'bg-[#181818] text-white/90 border border-white/5'
                        }`}>
                          {/* Allow structural line breaks rendering */}
                          <p className="whitespace-pre-line">{m.text}</p>
                        </div>
                        <span className="text-[8px] font-mono text-white/20 mt-1 uppercase text-right">
                          {m.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex space-x-2.5">
                    <div className="w-6 h-6 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] animate-spin">
                      <RefreshCw className="w-3.5 h-3.5" />
                    </div>
                    <div className="bg-[#181818] text-white/40 border border-white/5 px-4 py-2 text-[10px] font-mono uppercase tracking-widest flex items-center space-x-1">
                      <span>Analyzing catalog silhouettes...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Smart helpful queries triggers */}
            <div className="px-3.5 py-1.5 bg-[#0F0F0F] border-t border-white/5 flex gap-1.5 overflow-x-auto whitespace-nowrap">
              <button
                type="button"
                onClick={() => setInput("Can you suggest pairings for the Obsidian Jacket?")}
                className="bg-white/5 border border-white/10 hover:border-[#D4AF37] text-white/80 py-1.5 px-3 rounded-none text-[8.5px] font-mono tracking-wider uppercase cursor-pointer"
              >
                💎 SUGGEST PAIRINGS
              </button>
              <button
                type="button"
                onClick={() => setInput("How is the sizing on tailored wide trousers?")}
                className="bg-white/5 border border-white/10 hover:border-[#D4AF37] text-white/80 py-1.5 px-3 rounded-none text-[8.5px] font-mono tracking-wider uppercase cursor-pointer"
              >
                📏 SIZING FIT
              </button>
              <button
                type="button"
                onClick={() => setInput("What are care instructions for premium Mulberry silk?")}
                className="bg-white/5 border border-white/10 hover:border-[#D4AF37] text-white/80 py-1.5 px-3 rounded-none text-[8.5px] font-mono tracking-wider uppercase cursor-pointer"
              >
                🔬 FIBER MATTERS
              </button>
            </div>

            {/* Input form */}
            <form onSubmit={handleSend} className="p-3 bg-[#0F0F0F] border-t border-white/5 flex items-center space-x-2.5">
              <input
                id="chat-user-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="ASK ABOUT STYLING OR COUTURE FABRICS..."
                className="flex-1 bg-[#1A1A1A] text-xs text-white placeholder-white/20 border border-white/10 focus:border-[#D4AF37] px-3.5 py-2.5 outline-none font-mono uppercase tracking-wider"
              />
              <button
                id="chatbot-send-btn"
                type="submit"
                className="bg-[#D4AF37] hover:bg-white text-black p-2.5 rounded-none cursor-pointer transition-colors"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
