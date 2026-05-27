/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Plus, Minus, Trash2, Ticket, Sparkles, CreditCard, Landmark, CheckCircle } from 'lucide-react';
import { CartItem, Product, Coupon } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: (paymentMethod: 'COD' | 'Razorpay', coupon: Coupon | null, discountAmount: number) => void;
  user: any;
  onOpenAuth: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  user,
  onOpenAuth
}: CartDrawerProps) {
  const [couponCode, setCouponCode] = useState('');
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Razorpay'>('Razorpay');
  const [isProcessingCheckout, setIsProcessingCheckout] = useState(false);
  const [checkoutSuccessful, setCheckoutSuccessful] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  
  // Calculate discount dynamically based on coupon type and subtotal
  let discountAmount = 0;
  if (activeCoupon) {
    if (activeCoupon.discountType === 'percentage') {
      discountAmount = Math.round((subtotal * activeCoupon.value) / 100);
    } else {
      discountAmount = activeCoupon.value;
    }
  }

  const shippingCost = subtotal > 10000 || subtotal === 0 ? 0 : 500;
  const totalAmount = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleApplyCoupon = async () => {
    setCouponError('');
    setCouponSuccess('');
    if (!couponCode) return;

    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode, amount: subtotal })
      });
      
      const data = await res.json();
      if (res.ok && data.success) {
        setActiveCoupon(data.coupon);
        setCouponSuccess(`${data.coupon.code} applied successfully! Discount of ${data.coupon.discountType === 'percentage' ? `${data.coupon.value}%` : `₹${data.coupon.value}`} applied.`);
      } else {
        setCouponError(data.error || 'Invalid coupon code or minimum purchase not met.');
        setActiveCoupon(null);
      }
    } catch (err) {
      setCouponError('System connection error. Unable to validate coupon.');
    }
  };

  const handleCheckoutSubmit = () => {
    if (!user) {
      onOpenAuth();
      return;
    }
    
    setIsProcessingCheckout(true);
    // Simulate secure transaction sandbox
    setTimeout(() => {
      onCheckout(paymentMethod, activeCoupon, discountAmount);
      setIsProcessingCheckout(false);
      setCheckoutSuccessful(true);
      setTimeout(() => {
        setCheckoutSuccessful(false);
        onClose();
      }, 1500);
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          
          {/* Backdrop Glass */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="w-screen max-w-md bg-[#0F0F0F] border-l border-white/5 shadow-2xl flex flex-col justify-between"
            >
              
              {/* Header */}
              <div className="p-5 border-b border-white/5 flex items-center justify-between bg-[#121212]">
                <div className="flex items-center space-x-2.5">
                  <ShoppingBag className="w-4.5 h-4.5 text-[#D4AF37]" />
                  <span className="text-xs font-mono text-white/90 tracking-[0.2em] font-bold uppercase">
                    Your Atelier Cart ({cart.length})
                  </span>
                </div>
                <button
                  id="close-cart-btn"
                  onClick={onClose}
                  className="p-1 rounded-full text-white/40 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Success Screen */}
              {checkoutSuccessful ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]"
                  >
                    <CheckCircle className="w-8 h-8 text-[#D4AF37]" />
                  </motion.div>
                  <h3 className="text-sm font-mono tracking-[0.2em] text-[#D4AF37] font-bold uppercase">ORDER PROCESSED</h3>
                  <p className="text-[11px] text-white/40 font-mono tracking-widest max-w-xs">
                    Your DMM TEXTILES apparel order has been registered securely. Sizing confirmation and courier codes will arrive via registered credentials shortly.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                /* Empty Cart View */
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#1A1A1A] flex items-center justify-center text-white/40">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <h3 className="text-xs font-mono text-white tracking-[0.25em] font-bold uppercase">
                    YOUR COUTURE BAG IS VACANT
                  </h3>
                  <p className="text-[10.5px] font-sans text-white/40 max-w-xs leading-relaxed">
                    Explore our chapters to inject structured oversized jackets, Mulberry silks, and Belgian knits into your daily aesthetic lines.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-4 border border-[#D4AF37]/50 hover:border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/5 text-[10px] font-mono tracking-[0.25em] uppercase font-bold px-6 py-3.5 transition-all duration-300"
                  >
                    RETURN TO CHAPTERS
                  </button>
                </div>
              ) : (
                /* Cart Items List */
                <div className="flex-1 overflow-y-auto p-5 divide-y divide-white/5 space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex space-x-4 pt-4 first:pt-0 group">
                      <div className="w-16 aspect-[3/4] bg-[#1A1A1A] border border-white/5 flex-shrink-0 overflow-hidden relative">
                        <img 
                          src={item.product.images[0]} 
                          alt={item.product.name} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center" 
                        />
                      </div>
                      
                      <div className="flex-1 flex flex-col justify-between text-left">
                        <div>
                          <span className="text-[8.5px] font-mono text-[#D4AF37] tracking-widest uppercase mb-0.5 block">
                            DMM {item.product.category}
                          </span>
                          <h4 className="text-[11px] font-sans tracking-wider text-white font-medium uppercase leading-tight line-clamp-2">
                            {item.product.name}
                          </h4>
                          <span className="text-[9.5px] font-mono text-white/50 tracking-wider inline-block mt-1">
                            SIZE: <span className="text-[#D4AF37] font-bold">{item.selectedSize}</span>
                          </span>
                        </div>

                        <div className="flex items-center justify-between mt-2.5">
                          {/* Quantity manipulators */}
                          <div className="flex items-center space-x-1 border border-white/10 bg-black/40 px-2 py-0.5">
                            <button
                              id={`qty-decrease-${item.id}`}
                              onClick={() => { if (item.quantity > 1) onUpdateQuantity(item.id, item.quantity - 1) }}
                              className="p-1 text-white/40 hover:text-white transition-colors"
                              aria-label="Decrease amount"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-[10px] font-mono text-white/90 font-bold px-2">{item.quantity}</span>
                            <button
                              id={`qty-increase-${item.id}`}
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="p-1 text-white/40 hover:text-white transition-colors"
                              aria-label="Increase amount"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Price & Delete */}
                          <div className="flex items-center space-x-3">
                            <span className="text-[11.5px] font-sans font-bold text-white/95">
                              ₹{(item.product.price * item.quantity).toLocaleString()}
                            </span>
                            <button
                              id={`remove-item-${item.id}`}
                              onClick={() => onRemoveItem(item.id)}
                              className="text-white/30 hover:text-red-500 transition-colors p-1"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Coupon and Summary panel bottom */}
              {cart.length > 0 && !checkoutSuccessful && (
                <div className="bg-[#121212] border-t border-white/5 p-5 space-y-4">
                  
                  {/* Coupon section */}
                  <div className="space-y-2">
                    <span className="text-[8px] font-mono text-white/40 tracking-widest uppercase block">
                      PROMOTIONAL DOCK CODE
                    </span>
                    <div className="flex space-x-2">
                      <div className="relative flex-1">
                        <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
                        <input
                          id="coupon-input"
                          type="text"
                          placeholder="ENTER CODE (e.g. LUXE20, DMMFIRST)"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                          className="w-full bg-[#1A1A1A] text-[10px] tracking-widest font-mono placeholder-white/20 border border-white/10 focus:border-[#D4AF37] outline-none pl-9 pr-4 py-2 uppercase"
                        />
                      </div>
                      <button
                        id="apply-coupon-btn"
                        onClick={handleApplyCoupon}
                        className="bg-transparent border border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] text-xs font-mono text-[#D4AF37] tracking-widest px-4 py-2 cursor-pointer transition-all"
                      >
                        APPLY
                      </button>
                    </div>
                    {couponError && <p className="text-[9px] font-mono text-red-500 tracking-wider uppercase">{couponError}</p>}
                    {couponSuccess && <p className="text-[9px] font-mono text-green-500 tracking-wider uppercase">{couponSuccess}</p>}
                  </div>

                  {/* Pricing details */}
                  <div className="space-y-1.5 pt-2 text-[11px] font-mono text-white/50 tracking-wider">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="text-white">₹{subtotal.toLocaleString()}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-green-500">
                        <span>Discount ({activeCoupon?.code})</span>
                        <span>-₹{discountAmount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Shipping Care</span>
                      <span className="text-white">{shippingCost === 0 ? "Complimentary" : `₹${shippingCost}`}</span>
                    </div>
                    <div className="flex justify-between text-xs font-sans font-bold text-white pt-2 border-t border-white/5">
                      <span className="uppercase text-[10px] tracking-widest">Total Atelier Pay</span>
                      <span className="text-[#D4AF37] text-sm">₹{totalAmount.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Payment Gateway method triggers */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Razorpay')}
                      className={`flex items-center justify-center space-x-2 border py-2.5 transition-all cursor-pointer ${
                        paymentMethod === 'Razorpay'
                          ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37] font-bold'
                          : 'bg-transparent border-white/10 text-white/50 hover:border-white/30'
                      }`}
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span className="text-[9px] font-mono tracking-widest uppercase">Razorpay Card</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('COD')}
                      className={`flex items-center justify-center space-x-2 border py-2.5 transition-all cursor-pointer ${
                        paymentMethod === 'COD'
                          ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37] font-bold'
                          : 'bg-transparent border-white/10 text-white/50 hover:border-white/30'
                      }`}
                    >
                      <Landmark className="w-3.5 h-3.5" />
                      <span className="text-[9px] font-mono tracking-widest uppercase">Cash on Delivery</span>
                    </button>
                  </div>

                  {/* Secure Check out trigger */}
                  <button
                    id="submit-checkout-btn"
                    onClick={handleCheckoutSubmit}
                    disabled={isProcessingCheckout}
                    className="w-full bg-[#D4AF37] hover:bg-white text-black font-semibold uppercase text-[10px] font-mono tracking-[0.25em] py-4 cursor-pointer transition-all duration-300 flex items-center justify-center space-x-2 shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
                  >
                    <span>{isProcessingCheckout ? "DECRYPTING SANBOX TRANSACTION..." : "SUBMIT COUTURE ORDER"}</span>
                  </button>
                </div>
              )}

            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
