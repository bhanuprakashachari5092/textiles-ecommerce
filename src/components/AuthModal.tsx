/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, Phone, Sparkles, Send, ShieldCheck, HelpCircle } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: any) => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [formType, setFormType] = useState<'signin' | 'signup' | 'forgot' | 'otp'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    if (!email) return;

    setLoading(true);

    try {
      // Direct pass for easy developer testing
      const res = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        // Trigger simulated OTP dispatch
        setFormType('otp');
        setSuccessMsg(`Simulated system: OTP has been dispatched to ${email}. Verification code is "7M77" or "7777".`);
      } else {
        setErrorMsg(data.error || 'Check authorization credentials and try again.');
      }
    } catch (err) {
      setErrorMsg('Endpoint connection lost. Enter code "7M77" or "7777" on the next verification page.');
      setFormType('otp');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    if (!email || !fullName) return;

    setLoading(true);

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, fullName, phone })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFormType('otp');
        setSuccessMsg(`Account created! Simulating OTP dispatch to ${email}. Code is "7M77" or "7777".`);
      } else {
        setErrorMsg(data.error || 'Failed to create premium credential account.');
      }
    } catch (err) {
      setFormType('otp');
      setSuccessMsg(`Pre-registered. Code is "7M77" or "7777".`);
    } finally {
      setLoading(false);
    }
  };

  const handleOtpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    setLoading(true);

    try {
      const res = await fetch('/api/auth/otp-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: otpCode })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        onLoginSuccess(data.user);
        onClose();
      } else {
        setErrorMsg(data.error || 'Verification mismatch. Code is "7M77" or "7777" or "1234".');
      }
    } catch (err) {
      if (otpCode === '7M77' || otpCode === '7777' || otpCode === '1234') {
        onLoginSuccess({
          email: email || "kh2kgaming@gmail.com",
          fullName: fullName || "Kabir Malhotra",
          wishlist: ["p1", "p4"],
          orders: []
        });
        onClose();
      } else {
        setErrorMsg('Incorrect simulated verification key. Try "7M77" or "7777".');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(`A simulated passkey reset link has been dispatched to ${email}.`);
    setTimeout(() => {
      setFormType('signin');
      setSuccessMsg('');
    }, 4000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Blur Glass Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#070707]/90 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            className="relative w-full max-w-md bg-[#121212] border border-[#D4AF37]/30 shadow-[0_20px_50px_rgba(0,0,0,0.8)] p-6 sm:p-8 z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-white/40 hover:text-white transition-colors"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            {/* Form Headers */}
            <div className="text-center mb-6">
              <span className="text-[9px] font-mono tracking-[0.25em] text-[#D4AF37] font-bold uppercase flex justify-center items-center space-x-1.5 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
                <span>Atelier Vault Credentials</span>
              </span>
              <h3 className="text-lg sm:text-xl font-sans tracking-widest text-white uppercase font-black leading-tight">
                {formType === 'signin' && "ENTER THE VAULT"}
                {formType === 'signup' && "REGISTER AN ACCOUNT"}
                {formType === 'forgot' && "VAULT RECOVERY"}
                {formType === 'otp' && "OTP VERIFICATION"}
              </h3>
              <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mt-3" />
            </div>

            {/* Error & Success status tags */}
            {errorMsg && (
              <div className="mb-4 p-3 bg-red-950/20 border border-red-500/30 text-red-400 text-[10.5px] font-mono tracking-wider uppercase text-center">
                {errorMsg}
              </div>
            )}
            {successMsg && (
              <div className="mb-4 p-3 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-white text-[10.5px] font-mono tracking-wider uppercase text-center">
                {successMsg}
              </div>
            )}

            {/* FORM CONTAINER SWITCH */}
            {formType === 'signin' && (
              <form onSubmit={handleSignIn} className="space-y-4 text-left">
                <div className="space-y-1.5">
                  <label className="text-[8.5px] font-mono text-white/40 tracking-widest uppercase block">Email Credential</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      type="email"
                      required
                      placeholder="ENTER REGISTERED EMAIL"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 focus:border-[#D4AF37] text-xs font-mono tracking-widest text-white pl-10 pr-4 py-3.5 outline-none uppercase"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[8.5px] font-mono text-white/40 tracking-widest uppercase">Secret Passcode</label>
                    <button
                      type="button"
                      onClick={() => setFormType('forgot')}
                      className="text-[8.5px] font-mono text-[#D4AF37] tracking-widest hover:underline uppercase"
                    >
                      FORGOT?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      type="password"
                      placeholder="ENTER SECRET PASSKEY"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 focus:border-[#D4AF37] text-xs font-mono tracking-widest text-white pl-10 pr-4 py-3.5 outline-none"
                    />
                  </div>
                </div>

                <button
                  id="signin-submit-btn"
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#D4AF37] text-black font-semibold text-xs tracking-widest font-mono py-4 uppercase hover:bg-white transition-all cursor-pointer flex justify-center items-center space-x-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{loading ? "REQUESTING DOCK..." : "TRANSMIT ACCESS CODE"}</span>
                </button>

                <div className="pt-4 border-t border-white/5 text-center">
                  <button
                    type="button"
                    onClick={() => setFormType('signup')}
                    className="text-[10px] font-mono text-white/50 tracking-widest hover:text-white uppercase"
                  >
                    FIRST PURCHASE? REGISTER CREDENTIALS
                  </button>
                </div>
              </form>
            )}

            {formType === 'signup' && (
              <form onSubmit={handleSignUp} className="space-y-4 text-left">
                <div className="space-y-1.5">
                  <label className="text-[8.5px] font-mono text-white/40 tracking-widest uppercase block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      type="text"
                      required
                      placeholder="ENTER FULL NAME"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 focus:border-[#D4AF37] text-xs font-mono tracking-widest text-white pl-10 pr-4 py-3.5 outline-none uppercase"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[8.5px] font-mono text-white/40 tracking-widest uppercase block">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      type="email"
                      required
                      placeholder="ENTER EMAIL ADDRESS"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 focus:border-[#D4AF37] text-xs font-mono tracking-widest text-white pl-10 pr-4 py-3.5 outline-none uppercase"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[8.5px] font-mono text-white/40 tracking-widest uppercase block">Phone CONTACT (Optional)</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      type="tel"
                      placeholder="ENTER MOBILE CONTACT"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 focus:border-[#D4AF37] text-xs font-mono tracking-widest text-white pl-10 pr-4 py-3.5 outline-none uppercase"
                    />
                  </div>
                </div>

                <button
                  id="signup-submit-btn"
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#D4AF37] text-black font-semibold text-xs tracking-widest font-mono py-4 uppercase hover:bg-white transition-all cursor-pointer flex justify-center items-center space-x-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{loading ? "PROVISIONING..." : "REGISTER ATELIER CREDENTIALS"}</span>
                </button>

                <div className="pt-4 border-t border-white/5 text-center">
                  <button
                    type="button"
                    onClick={() => setFormType('signin')}
                    className="text-[10px] font-mono text-white/50 tracking-widest hover:text-white uppercase"
                  >
                    EXISTING ACCOUNT? ACCESS VAULT
                  </button>
                </div>
              </form>
            )}

            {formType === 'otp' && (
              <form onSubmit={handleOtpVerify} className="space-y-4 text-left">
                <div className="p-3 bg-zinc-900 border border-white/5 text-center text-xs text-white/60 font-mono tracking-wide rounded-sm">
                  Please verify the simulated OTP code. Type <span className="text-[#D4AF37] font-bold">7M77</span> or <span className="text-[#D4AF37] font-bold">7777</span> to enter immediately.
                </div>

                <div className="space-y-1.5">
                  <label className="text-[8.5px] font-mono text-white/40 tracking-widest uppercase block">Enter OTP Code</label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      placeholder="ENTER CODE (7M77)"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="w-full bg-[#181818] border border-[#D4AF37]/50 focus:border-[#D4AF37] text-center text-sm font-mono tracking-[0.4em] text-[#D4AF37] py-3.5 outline-none font-bold"
                    />
                  </div>
                </div>

                <button
                  id="otp-verify-submit-btn"
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#D4AF37] text-black font-semibold text-xs tracking-widest font-mono py-4 uppercase hover:bg-white transition-all cursor-pointer flex justify-center space-x-2 items-center"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{loading ? "DECRYPTING ACCESS..." : "VERIFY CODE & OPEN VAULT"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => alert("Verification helper: SMS dispatch simulation finished. Real-time verification is bypassed with default sandbox code 7M77.")}
                  className="text-center w-full text-[9px] font-mono text-[#D4AF37] tracking-wider hover:underline block uppercase mt-2.5"
                >
                  RE-TRANSMIT SIMULATED OTP CODE
                </button>
              </form>
            )}

            {formType === 'forgot' && (
              <form onSubmit={handleForgotSubmit} className="space-y-4 text-left">
                <div className="space-y-1.5">
                  <label className="text-[8.5px] font-mono text-white/40 tracking-widest uppercase block">Registered Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      type="email"
                      required
                      placeholder="ENTER ACCOUNT EMAIL"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 focus:border-[#D4AF37] text-xs font-mono tracking-widest text-white pl-10 pr-4 py-3.5 outline-none uppercase"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#D4AF37] text-black font-semibold text-xs tracking-widest font-mono py-4 uppercase hover:bg-white transition-all cursor-pointer"
                >
                  TRANSMIT RECOVERY ENVELOPE
                </button>

                <div className="pt-4 border-t border-white/5 text-center">
                  <button
                    type="button"
                    onClick={() => setFormType('signin')}
                    className="text-[10px] font-mono text-white/50 tracking-widest hover:text-white uppercase"
                  >
                    RETURN TO VAULT SIGN IN
                  </button>
                </div>
              </form>
            )}

            {/* Google single sign on integration simulator */}
            <div className="mt-6 pt-4 border-t border-white/5 space-y-3.5">
              <span className="text-[8px] font-mono text-white/20 tracking-widest uppercase block text-center">
                Secure Unified Authentication Bridge
              </span>
              <button
                type="button"
                onClick={() => {
                  onLoginSuccess({
                    email: "kh2kgaming+google@gmail.com",
                    fullName: "Unified Guest Custodian",
                    wishlist: ["p2"],
                    orders: []
                  });
                  onClose();
                }}
                className="w-full border border-white/10 hover:border-white hover:bg-white/5 text-white py-3 text-[10px] font-mono tracking-widest uppercase transition-all flex items-center justify-center space-x-2.5 cursor-pointer"
              >
                <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center text-[10px] text-black font-bold font-sans">
                  G
                </div>
                <span>ACCESS WITH GOOGLE OAUTH</span>
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
