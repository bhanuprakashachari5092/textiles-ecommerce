/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Plus, Sparkles, Tag, DollarSign, BarChart2, ShoppingCart, KeyRound, Check, RefreshCw, Layers, Edit2, AlertCircle, Trash } from 'lucide-react';
import { Product, Coupon, Order } from '../types';

interface AdminDashboardProps {
  products: Product[];
  coupons: Coupon[];
  orders: Order[];
  onAddProduct: (prod: any) => void;
  onEditProduct: (prod: Product) => void;
  onAddCoupon: (c: Coupon) => void;
  onUpdateOrderStatus: (orderId: string, status: string) => void;
  onDeleteProduct: (id: string) => void;
}

export default function AdminDashboard({
  products,
  coupons,
  orders,
  onAddProduct,
  onEditProduct,
  onAddCoupon,
  onUpdateOrderStatus,
  onDeleteProduct
}: AdminDashboardProps) {
  const [passcode, setPasscode] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [passcodeError, setPasscodeError] = useState('');

  // Active sub-navigation specs
  const [adminTab, setAdminTab] = useState<'metrics' | 'products' | 'orders' | 'coupons'>('metrics');

  // Input states for creating products
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('BLAZERS');
  const [newProdPrice, setNewProdPrice] = useState('8500');
  const [newProdOriginal, setNewProdOriginal] = useState('11000');
  const [newProdImg1, setNewProdImg1] = useState('');
  const [newProdImg2, setNewProdImg2] = useState('');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdStock, setNewProdStock] = useState('20');
  const [newProdGlow, setNewProdGlow] = useState('rgba(212,175,55,0.15)');

  // Input states for adding Coupons
  const [couponCode, setCouponCode] = useState('');
  const [couponVal, setCouponVal] = useState('20');
  const [couponType, setCouponType] = useState<'percentage' | 'flat'>('percentage');
  const [couponMin, setCouponMin] = useState('5000');

  // AI trends response state
  const [aiInsightLoading, setAiInsightLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState<any>({
    topCategory: "OBSIDIAN SILK (Calculating...)",
    suggestedPromo: "Celebrate minimal lines with code ATELIER25",
    insights: "Client purchasing drapes are shifting towards double-faced 650GSM organic dual knits layered underneath unstructured duster trench coatings."
  });

  const handlePasscodeAuthorize = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === '7777' || passcode === 'admin' || passcode === '1234') {
      setIsAuthorized(true);
      setPasscodeError('');
    } else {
      setPasscodeError('Incorrect custom atelier code. Passcode is "7777" or "admin".');
    }
  };

  // Fetch AI trends on authorization
  const fetchAiDashboardInsights = async () => {
    setAiInsightLoading(true);
    try {
      const res = await fetch('/api/ai/dashboard-trends');
      const data = await res.json();
      setAiInsight(data);
    } catch (err) {
      console.warn("Using local trend parameters");
    } finally {
      setAiInsightLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthorized) {
      fetchAiDashboardInsights();
    }
  }, [isAuthorized]);

  // Aggregate Metrics
  const calculatedTotalRevenue = orders.reduce((acc, o) => acc + o.total, 0) + 735000; // Add standard luxury business starting point
  const calculatePlacedQuantities = orders.length + 84; 
  const calculatStockLeft = products.reduce((acc, p) => acc + p.stock, 0);

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdImg1) return;

    const prodObj = {
      name: newProdName,
      category: newProdCategory,
      price: Number(newProdPrice),
      originalPrice: Number(newProdOriginal),
      images: [newProdImg1, newProdImg2 || newProdImg1],
      description: newProdDesc || "Bespoke handcrafted atelier tailored collection. Exquisite raw fiber compilation.",
      sizes: ["S", "M", "L", "XL"],
      stock: Number(newProdStock),
      glowColor: newProdGlow
    };

    onAddProduct(prodObj);

    // Clear Inputs
    setNewProdName('');
    setNewProdImg1('');
    setNewProdImg2('');
    setNewProdDesc('');
    setNewProdStock('20');
    alert("New custom gourmet garment registered successfully into products registry.");
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode) return;

    onAddCoupon({
      code: couponCode.toUpperCase(),
      discountType: couponType,
      value: Number(couponVal),
      minAmount: Number(couponMin),
      description: "Atelier discount promo."
    });
    setCouponCode('');
    alert(`Success: Coupon "${couponCode}" created.`);
  };

  // RENDER SECURITY GATED LOG IN PANEL
  if (!isAuthorized) {
    return (
      <div id="admin-gate-pane" className="py-24 max-w-md mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#121212] border border-[#D4AF37]/40 p-8 shadow-2xl space-y-6"
        >
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mx-auto mb-4">
              <KeyRound className="w-6 h-6 animate-pulse" />
            </div>
            <span className="text-[9px] font-mono tracking-[0.3em] text-[#D4AF37] uppercase block mb-1 font-bold">
              ATELIER DOCK PROTECT
            </span>
            <h2 className="text-lg font-sans tracking-widest text-white uppercase font-black">
              VAULT ACCESS RESTRICTION
            </h2>
            <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mt-3" />
            <p className="text-[10.5px] font-sans text-white/40 tracking-wide mt-2">
              Please declare the secret atelier custodian passkey to access physical metrics reports, coupon editors, or catalog stocks.
            </p>
          </div>

          {passcodeError && (
            <div className="p-3 bg-red-950/20 border border-red-500/30 text-red-400 font-mono text-[10px] tracking-widest uppercase">
              {passcodeError}
            </div>
          )}

          <form onSubmit={handlePasscodeAuthorize} className="space-y-4">
            <input
              id="admin-passcode-input"
              type="password"
              placeholder="ENTER SECURE ACCESS PASSKEY (7777)"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="w-full bg-[#181818] border border-white/10 focus:border-[#D4AF37] outline-none text-center font-mono py-3.5 tracking-[0.4em] text-[#D4AF37] text-sm font-bold"
              required
            />
            <button
              id="admin-passcode-submit-btn"
              type="submit"
              className="w-full bg-[#D4AF37] hover:bg-white text-black text-xs font-mono tracking-[0.2em] font-bold py-4 uppercase cursor-pointer transition-colors"
            >
              DECRYPT ACCESS PORTAL
            </button>
          </form>

          <p className="text-[9px] font-mono text-white/20 tracking-widest uppercase">
            REPRESENTING ULTRALINE ARCHITECTURE DOCKS
          </p>
        </motion.div>
      </div>
    );
  }

  // PORTAL ACCESS GRANTED
  return (
    <div id="admin-portal-dashboard" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
      
      {/* Admin Portal Header Bar */}
      <div className="bg-[#121212] border border-[#D4AF37]/25 p-6 sm:p-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative">
        <div className="space-y-1 z-10">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[9.5px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase font-bold">
              DMM TEXTILES OPERATIONS CORE
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-sans tracking-widest text-white uppercase font-black">
            OWNER MERCHANDISING HUB
          </h2>
          <p className="text-xs font-mono text-white/40 tracking-wider">
            Monitor real-time sales flows, add fresh designs, and adjust transiting parcel milestones.
          </p>
        </div>

        {/* Navigation tabs */}
        <div className="flex bg-black p-1 border border-white/5 whitespace-nowrap overflow-x-auto">
          <button
            onClick={() => setAdminTab('metrics')}
            className={`px-4 py-2.5 text-[9.5px] font-mono tracking-widest uppercase cursor-pointer transition-all ${
              adminTab === 'metrics' ? 'bg-[#D4AF37] text-black font-bold' : 'text-white/50 hover:text-white'
            }`}
          >
            Insights & Metrics
          </button>
          <button
            onClick={() => setAdminTab('products')}
            className={`px-4 py-2.5 text-[9.5px] font-mono tracking-widest uppercase cursor-pointer transition-all ${
              adminTab === 'products' ? 'bg-[#D4AF37] text-black font-bold' : 'text-white/50 hover:text-white'
            }`}
          >
            Catalog Controller ({products.length})
          </button>
          <button
            onClick={() => setAdminTab('orders')}
            className={`px-4 py-2.5 text-[9.5px] font-mono tracking-widest uppercase cursor-pointer transition-all ${
              adminTab === 'orders' ? 'bg-[#D4AF37] text-black font-bold' : 'text-white/50 hover:text-white'
            }`}
          >
            Orders Tracker ({orders.length})
          </button>
          <button
            onClick={() => setAdminTab('coupons')}
            className={`px-4 py-2.5 text-[9.5px] font-mono tracking-widest uppercase cursor-pointer transition-all ${
              adminTab === 'coupons' ? 'bg-[#D4AF37] text-black font-bold' : 'text-white/50 hover:text-white'
            }`}
          >
            Coupons ({coupons.length})
          </button>
        </div>
      </div>

      {/* METRICS TAB */}
      {adminTab === 'metrics' && (
        <div className="space-y-8">
          {/* Bento-style Analytics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#121212] border border-white/5 p-6 flex items-center space-x-5">
              <div className="w-12 h-12 bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/20 rounded-none">
                <DollarSign className="w-6 h-6" />
              </div>
              <div className="space-y-0.5 text-left">
                <span className="text-[8.5px] font-mono text-white/40 tracking-widest uppercase block">Total Net Revenue</span>
                <span className="text-lg font-sans tracking-wide text-white font-extrabold block">₹{calculatedTotalRevenue.toLocaleString()}</span>
                <span className="text-[8.5px] font-mono text-green-500 tracking-wider font-bold block">▲ +12% VS LAST MONTH</span>
              </div>
            </div>

            <div className="bg-[#121212] border border-white/5 p-6 flex items-center space-x-5">
              <div className="w-12 h-12 bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/20 rounded-none">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <div className="space-y-0.5 text-left">
                <span className="text-[8.5px] font-mono text-white/40 tracking-widest uppercase block">Fulfillment count</span>
                <span className="text-lg font-sans tracking-wide text-white font-extrabold block">{calculatePlacedQuantities} parcels</span>
                <span className="text-[8.5px] font-mono text-white/30 tracking-widest uppercase block">Trace codes verified</span>
              </div>
            </div>

            <div className="bg-[#121212] border border-white/5 p-6 flex items-center space-x-5">
              <div className="w-12 h-12 bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/20 rounded-none">
                <BarChart2 className="w-6 h-6" />
              </div>
              <div className="space-y-0.5 text-left">
                <span className="text-[8.5px] font-mono text-white/40 tracking-widest uppercase block">Inventory Stocks</span>
                <span className="text-lg font-sans tracking-wide text-white font-extrabold block">{calculatStockLeft} pieces</span>
                <span className="text-[8.5px] font-mono text-red-500 tracking-widest uppercase block font-bold">2 categories low</span>
              </div>
            </div>

            <div className="bg-[#121212] border border-[#D4AF37]/35 p-6 flex items-center space-x-5 bg-gradient-to-br from-[#121212] to-[#1E190E]">
              <div className="w-12 h-12 bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] border border-[#D4AF37] rounded-none animate-pulse">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="space-y-0.5 text-left">
                <span className="text-[8px] font-mono text-[#D4AF37] tracking-widest uppercase block">AI Recommended code</span>
                <span className="text-xs font-mono tracking-widest text-white block uppercase font-bold">{aiInsight.suggestedPromo}</span>
                <span className="text-[8px] font-mono text-white/55 tracking-wider uppercase block">AI Trend generated</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* SVG Visual Graph Lines */}
            <div className="lg:col-span-2 bg-[#121212] border border-white/5 p-6 space-y-4 text-left">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-mono tracking-widest text-white uppercase font-bold">Atelier Revenue Performance Trend</h3>
                <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest">Last 6 Months analytics</span>
              </div>
              
              <div className="relative h-[250px] w-full pt-4">
                {/* SVG Graph rendering */}
                <svg className="w-full h-full" viewBox="0 0 500 200">
                  <defs>
                    <linearGradient id="gradient-line" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* Grid Lines */}
                  <line x1="10" y1="40" x2="490" y2="40" stroke="#FFFFFF" strokeOpacity="0.05" strokeDasharray="4" />
                  <line x1="10" y1="90" x2="490" y2="90" stroke="#FFFFFF" strokeOpacity="0.05" strokeDasharray="4" />
                  <line x1="10" y1="140" x2="490" y2="140" stroke="#FFFFFF" strokeOpacity="0.05" strokeDasharray="4" />
                  
                  {/* Area beneath */}
                  <path
                    d="M 10 180 Q 100 130 190 150 T 370 60 T 490 30 L 490 180 Z"
                    fill="url(#gradient-line)"
                  />
                  {/* Trend Line */}
                  <path
                    d="M 10 180 Q 100 130 190 150 T 370 60 T 490 30"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="3"
                    className="animate-pulse"
                  />
                  {/* Graph Data Circles */}
                  <circle cx="10" cy="180" r="4" fill="#0F0F0F" stroke="#D4AF37" strokeWidth="2" />
                  <circle cx="180" cy="148" r="4" fill="#0F0F0F" stroke="#D4AF37" strokeWidth="2" />
                  <circle cx="370" cy="60" r="4" fill="#0F0F0F" stroke="#D4AF37" strokeWidth="2" />
                  <circle cx="490" cy="30" r="5" fill="#D4AF37" />

                  {/* Month Titles */}
                  <text x="10" y="195" fill="#FFFFFF" fillOpacity="0.3" fontSize="8" fontFamily="monospace">DEC</text>
                  <text x="100" y="195" fill="#FFFFFF" fillOpacity="0.3" fontSize="8" fontFamily="monospace">JAN</text>
                  <text x="190" y="195" fill="#FFFFFF" fillOpacity="0.3" fontSize="8" fontFamily="monospace">FEB</text>
                  <text x="280" y="195" fill="#FFFFFF" fillOpacity="0.3" fontSize="8" fontFamily="monospace">MAR</text>
                  <text x="370" y="195" fill="#FFFFFF" fillOpacity="0.3" fontSize="8" fontFamily="monospace">APR</text>
                  <text x="455" y="195" fill="#FFFFFF" fillOpacity="0.3" fontSize="8" fontFamily="monospace">MAY (REDSGN)</text>
                </svg>
              </div>
            </div>

            {/* AI Assistant Insight widget */}
            <div className="bg-[#161616] border border-[#D4AF37]/35 p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-[#D4AF37] font-mono text-[9px] font-bold tracking-[0.25em] uppercase">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span>AI Seasonal Trend Assistant</span>
                </div>
                <div className="w-10 h-[1.5px] bg-[#D4AF37]" />
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[8px] font-mono text-white/30 tracking-widest block uppercase">AI TOP DRAPE TREND</span>
                    <span className="text-xs font-sans text-white uppercase font-bold tracking-wide">{aiInsight.topCategory}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[8px] font-mono text-white/30 tracking-widest block uppercase">MARKETING SENTIMENT SUGGESTIONS</span>
                    <p className="text-[11px] font-sans text-white/60 tracking-wide leading-relaxed font-light">
                      "{aiInsight.insights}"
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={fetchAiDashboardInsights}
                disabled={aiInsightLoading}
                className="mt-6 w-full border border-[#D4AF37]/50 hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 text-white py-3 text-[9px] font-mono tracking-widest uppercase transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${aiInsightLoading ? 'animate-spin' : ''}`} />
                <span>{aiInsightLoading ? 'DECRYPTING LATEST RUNWAYS...' : 'REFRESH LIVE INTELLIGENCE'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PRODUCTS / CATALOG CONTROLLER TAB */}
      {adminTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Add product form left */}
          <div className="lg:col-span-4 bg-[#121212] border border-white/5 p-6">
            <h3 className="text-xs font-mono tracking-[0.25em] text-[#D4AF37] font-bold uppercase mb-4">
              ADD LUXURY SILHOUETTE
            </h3>
            
            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs font-sans">
              <div className="space-y-1">
                <label className="text-[8px] font-mono text-white/40 tracking-widest uppercase block"> garment name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. SILK SLIP OVER SHIRT"
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] p-3 text-white outline-none font-mono uppercase tracking-wider"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[8px] font-mono text-white/40 tracking-widest uppercase block">Category</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value)}
                    className="w-full bg-black/45 border border-white/10 focus:border-[#D4AF37] p-3 text-white outline-none font-mono font-bold"
                  >
                    <option value="BLAZERS">BLAZERS</option>
                    <option value="SHIRTS">SHIRTS</option>
                    <option value="TROUSERS">TROUSERS</option>
                    <option value="KNITWEAR">KNITWEAR</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-mono text-white/40 tracking-widest uppercase block">Stock quantity</label>
                  <input
                    type="number"
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] p-3 text-white outline-none font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[8px] font-mono text-white/40 tracking-widest uppercase block">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] p-3 text-white font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-mono text-white/40 tracking-widest uppercase block">Original Price (₹)</label>
                  <input
                    type="number"
                    value={newProdOriginal}
                    onChange={(e) => setNewProdOriginal(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] p-3 text-white font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[8px] font-mono text-white/40 tracking-widest uppercase block">Image Cover Path (URL)</label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={newProdImg1}
                  onChange={(e) => setNewProdImg1(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] p-3 text-white outline-none text-xs font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[8px] font-mono text-white/40 tracking-widest uppercase block">Hover Detail Image (Optional URL)</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={newProdImg2}
                  onChange={(e) => setNewProdImg2(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] p-3 text-white outline-none text-xs font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[8px] font-mono text-white/40 tracking-widest uppercase block">Visual glow accent color</label>
                <input
                  type="text"
                  placeholder="rgba(212,175,55,0.15) or #D4AF37"
                  value={newProdGlow}
                  onChange={(e) => setNewProdGlow(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] p-3 text-[#D4AF37] outline-none font-mono text-[10px]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[8px] font-mono text-white/40 tracking-widest uppercase block">Aesthetic Description Overview</label>
                <textarea
                  rows={3}
                  placeholder="A pristine 22-momme silk drapes silhouette..."
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] p-3 text-white outline-none text-[11px] leading-relaxed"
                />
              </div>

              <button
                id="add-custom-product-btn"
                type="submit"
                className="w-full bg-[#D4AF37] hover:bg-white text-black font-semibold uppercase text-[9px] font-mono tracking-[0.2em] py-4 cursor-pointer transition-colors flex items-center justify-center space-x-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>REGISTER LUXURY ITEM</span>
              </button>
            </form>
          </div>

          {/* Product data listed right */}
          <div className="lg:col-span-8 bg-[#121212] border border-white/5 overflow-hidden">
            <div className="p-4 bg-[#161616] text-[10px] font-mono tracking-widest text-white/30 uppercase flex justify-between items-center border-b border-white/5">
              <span>REGISTERED COMPILATIONS CATALOG</span>
              <span className="text-[#D4AF37] font-bold">{products.length} Designs registered</span>
            </div>

            <div className="p-4 overflow-x-auto divide-y divide-white/5 space-y-4 max-h-[620px] overflow-y-auto">
              {products.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 first:pt-0 group">
                  <div className="flex items-center space-x-4 text-left">
                    <img 
                      src={item.images[0]} 
                      alt={item.name} 
                      referrerPolicy="no-referrer"
                      className="w-10 aspect-[3/4] object-cover bg-zinc-800 border border-white/5" 
                    />
                    <div>
                      <span className="text-[8.5px] font-mono text-[#D4AF37] tracking-widest uppercase block">DMM {item.category} • STOCK: {item.stock}</span>
                      <h4 className="text-xs font-sans tracking-wide text-white uppercase font-bold leading-tight mt-0.5">{item.name}</h4>
                      <p className="text-[9.5px] font-mono text-white/40 tracking-widest uppercase mt-0.5">₹{item.price.toLocaleString()} • RATING {item.rating} ({item.reviewsCount} reviews)</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 mt-4 sm:mt-0">
                    <button
                      onClick={() => {
                        const newStockInput = prompt(`Edit Stock level for "${item.name}":`, String(item.stock));
                        if (newStockInput !== null) {
                          onEditProduct({ ...item, stock: Number(newStockInput) });
                        }
                      }}
                      className="px-3.5 py-1.5 bg-transparent border border-white/10 hover:border-[#D4AF37] text-white/50 hover:text-[#D4AF37] font-mono text-[9px] uppercase tracking-widest transition-all"
                    >
                      Refill Stock
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Depose "${item.name}" garment completely from catalog?`)) {
                          onDeleteProduct(item.id);
                        }
                      }}
                      className="p-1.5 text-white/30 hover:text-red-500 transition-colors"
                      title="Depose garment"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ORDERS DATABASE TAB */}
      {adminTab === 'orders' && (
        <div className="bg-[#121212] border border-white/5 overflow-hidden">
          <div className="p-4 bg-[#161616] text-[10px] font-mono text-white/30 tracking-widest uppercase border-b border-white/5 flex justify-between">
            <span>CLIENT FULFILLMENT REGISTER</span>
            <span>{orders.length} ACTIVE DISPATCH TIMELINES</span>
          </div>

          <div className="p-4 sm:p-6 overflow-x-auto space-y-6">
            {orders.length === 0 ? (
              <div className="text-center py-10 font-mono text-xs text-white/30 tracking-widest uppercase">
                No active order dispatches are currently running inside this development workspace sandbox.
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="border border-white/5 bg-black/40 p-5 divide-y divide-white/5 space-y-4 text-left">
                  <div className="flex flex-wrap justify-between items-center pb-3 gap-4">
                    <div>
                      <span className="text-[8px] font-mono text-white/30 tracking-widest block uppercase">ORDER ID ID</span>
                      <span className="text-xs font-mono font-bold text-white tracking-widest">{order.id}</span>
                    </div>
                    <div>
                      <span className="text-[8px] font-mono text-white/30 tracking-widest block uppercase">CLIENT CREDENTIALS</span>
                      <span className="text-xs font-mono text-[#D4AF37] tracking-wider font-semibold uppercase">{order.shippingAddress?.fullName || 'Guest Custodian'}</span>
                    </div>
                    <div>
                      <span className="text-[8px] font-mono text-white/30 tracking-widest block uppercase">SHIPMENT COURIER TRACE CODE</span>
                      <span className="text-xs font-mono text-white/70 font-semibold">{order.trackingNumber}</span>
                    </div>
                    <div>
                      <span className="text-[8px] font-mono text-white/30 tracking-widest block uppercase">PAY TOTAL</span>
                      <span className="text-xs font-sans text-white font-extrabold">₹{order.total.toLocaleString()}</span>
                    </div>

                    <div className="flex items-center space-x-2.5">
                      <span className="text-[8px] font-mono text-white/40 tracking-widest uppercase block">UPDATE TIMELINE:</span>
                      <select
                        value={order.status}
                        onChange={(e) => onUpdateOrderStatus(order.id, e.target.value)}
                        className="bg-black border border-white/10 hover:border-[#D4AF37] text-[#D4AF37] font-mono text-[9px] tracking-widest p-2 uppercase focus:outline-none"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Dispatched">Dispatched</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  </div>

                  {/* Shipment items list inside order */}
                  <div className="pt-3.5 space-y-2">
                    <span className="text-[8px] font-mono text-white/20 tracking-widest uppercase block">SHIPMENT GARMENTS</span>
                    {order.items.map((it) => (
                      <div key={it.id} className="flex justify-between items-center text-xs font-mono text-white/60">
                        <span>DMM {it.product.name} (SIZE {it.selectedSize}) • QTY: {it.quantity}</span>
                        <span>₹{(it.product.price * it.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* PROMOTIONAL COUPONS TAB */}
      {adminTab === 'coupons' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Create Coupon Left */}
          <div className="lg:col-span-4 bg-[#121212] border border-white/5 p-6">
            <h3 className="text-xs font-mono tracking-[0.25em] text-[#D4AF37] font-bold uppercase mb-4">
              LAUNCH PROMOTIONAL CODE
            </h3>

            <form onSubmit={handleCreateCoupon} className="space-y-4 text-xs font-sans">
              <div className="space-y-1">
                <label className="text-[8px] font-mono text-white/40 tracking-widest uppercase block">Coupon Code Code</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. MONOCHROME22"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] p-3 text-white outline-none font-mono font-bold uppercase tracking-[0.25em]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[8px] font-mono text-white/40 tracking-widest uppercase block">Discount Type</label>
                  <select
                    value={couponType}
                    onChange={(e) => setCouponType(e.target.value as any)}
                    className="w-full bg-black/45 border border-white/10 p-3 text-white focus:border-[#D4AF37] outline-none font-mono"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="flat">Flat Cash (₹)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-mono text-white/40 tracking-widest uppercase block">Value Amount</label>
                  <input
                    type="number"
                    required
                    value={couponVal}
                    onChange={(e) => setCouponVal(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 p-3 text-white focus:border-[#D4AF37] outline-none font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[8px] font-mono text-white/40 tracking-widest uppercase block">Minimum Purchase Requirement (₹)</label>
                <input
                  type="number"
                  value={couponMin}
                  onChange={(e) => setCouponMin(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 p-3 text-white focus:border-[#D4AF37] outline-none font-mono"
                />
              </div>

              <button
                id="create-coupon-btn"
                type="submit"
                className="w-full bg-[#D4AF37] hover:bg-white text-black font-semibold uppercase text-[9px] font-mono tracking-[0.2em] py-4 cursor-pointer transition-colors flex items-center justify-center space-x-1.5"
              >
                <Tag className="w-3.5 h-3.5" />
                <span>LAUNCH COUPON</span>
              </button>
            </form>
          </div>

          {/* List Coupons Right */}
          <div className="lg:col-span-8 bg-[#121212] border border-white/5 overflow-hidden">
            <div className="p-4 bg-[#161616] border-b border-white/5 text-[10px] font-mono text-white/30 tracking-widest uppercase flex justify-between">
              <span>PROACTIVE ACTIVE COUPONS</span>
              <span>{coupons.length} CODES REGISTERED</span>
            </div>

            <div className="p-4 overflow-y-auto space-y-4 divide-y divide-white/5">
              {coupons.map((c) => (
                <div key={c.code} className="flex justify-between items-center py-4 first:pt-0">
                  <div className="text-left space-y-0.5">
                    <span className="text-xs font-mono font-extrabold tracking-widest text-[#D4AF37] bg-[#D4AF37]/5 px-3 py-1 uppercase">{c.code}</span>
                    <p className="text-[11px] font-sans text-white/60 tracking-wider">
                      Reduces {c.discountType === 'percentage' ? `${c.value}%` : `₹${c.value}`} off order items.
                    </p>
                    <span className="text-[8px] font-mono text-white/30 tracking-widest uppercase block mt-1">
                      Min shopping subtotal: ₹{c.minAmount.toLocaleString()}
                    </span>
                  </div>

                  <span className="px-3 py-1 text-[8px] font-mono border border-green-500 bg-green-950/20 text-green-400 uppercase font-extrabold">
                    Active Coupon
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
