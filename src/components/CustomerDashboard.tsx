/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, MapPin, Package, Clock, CheckCircle, ArrowRight, ShieldCheck, Landmark, Edit, Save } from 'lucide-react';
import { Order, UserProfile } from '../types';

interface CustomerDashboardProps {
  user: UserProfile;
  orders: Order[];
  onUpdateProfile: (name: string, phone: string, address: any) => void;
}

export default function CustomerDashboard({ user, orders, onUpdateProfile }: CustomerDashboardProps) {
  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>('orders');

  // Edit states for user profile details
  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(user.fullName);
  const [phoneInput, setPhoneInput] = useState(user.phone || '');
  const [streetInput, setStreetInput] = useState(user.address?.street || '');
  const [cityInput, setCityInput] = useState(user.address?.city || '');
  const [stateInput, setStateInput] = useState(user.address?.state || '');
  const [zipInput, setZipInput] = useState(user.address?.zipCode || '');

  const handleSaveProfile = () => {
    const updatedAddress = {
      fullName: nameInput,
      street: streetInput,
      city: cityInput,
      state: stateInput,
      zipCode: zipInput,
      phone: phoneInput
    };
    onUpdateProfile(nameInput, phoneInput, updatedAddress);
    setIsEditing(false);
  };

  return (
    <div id="customer-dashboard-pane" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
      
      {/* Dashboard Brand Header banner */}
      <div className="bg-[#121212] border border-white/5 p-6 sm:p-10 mb-8 relative overflow-hidden">
        <div className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#D4AF37]/5 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-[10px] font-mono tracking-[0.3em] text-[#D4AF37] font-semibold uppercase">
              CLIENT PORTAL VAULT
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans tracking-widest text-white uppercase font-black">
              WELCOME BACK, {user.fullName.toUpperCase()}
            </h2>
            <p className="text-xs font-sans text-white/40 tracking-wider">
              Review exclusive parcel transport timelines or update physical address specs.
            </p>
          </div>

          <div className="flex bg-black p-1 border border-white/5 whitespace-nowrap">
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-5 py-2.5 text-[10px] font-mono tracking-widest uppercase cursor-pointer transition-all ${
                activeTab === 'orders'
                  ? 'bg-[#D4AF37] text-black font-bold'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              Order Trackers ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-5 py-2.5 text-[10px] font-mono tracking-widest uppercase cursor-pointer transition-all ${
                activeTab === 'profile'
                  ? 'bg-[#D4AF37] text-black font-bold'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              Profile Settings
            </button>
          </div>
        </div>
      </div>

      {/* RENDER ACTIVE TAB COHORT */}
      {activeTab === 'orders' ? (
        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="text-center p-12 bg-[#121212] border border-white/5">
              <Package className="w-12 h-12 text-white/30 mx-auto mb-4" />
              <h3 className="text-xs font-mono text-white tracking-[0.25em] font-extrabold uppercase">NO COMMITTED ORDERS FOUND</h3>
              <p className="text-[11px] font-sans text-white/40 max-w-md mx-auto mt-2 leading-relaxed">
                You have not placed any orders yet. Once checked out, exclusive tracking milestones with white-glove transport codes will display instantly.
              </p>
            </div>
          ) : (
            // Orders list mapping
            orders.map((order) => {
              const trackingEvents = order.trackingEvents || [];
              const latestEvent = trackingEvents[trackingEvents.length - 1] || { status: order.status, description: "Registered packing ID." };
              
              return (
                <div key={order.id} className="bg-[#121212] border border-white/5 divide-y divide-white/5">
                  {/* Order Meta details bar */}
                  <div className="p-5 flex flex-wrap justify-between items-center gap-4 bg-[#161616]">
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-white/40 tracking-widest block uppercase">ORDER IDENTIFIER</span>
                      <span className="text-xs font-mono text-white font-extrabold tracking-widest uppercase">{order.id}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-white/40 tracking-widest block uppercase">COMMITTED DATE</span>
                      <span className="text-xs font-mono text-white/85 tracking-widest">
                        {new Date(order.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-white/40 tracking-widest block uppercase font-semibold text-[#D4AF37]">PAYMENT METHOD</span>
                      <span className="text-xs font-mono text-[#D4AF37] font-bold uppercase tracking-widest">{order.paymentMethod}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-white/40 tracking-widest block uppercase">TOTAL AMOUNT</span>
                      <span className="text-xs font-sans text-[#D4AF37] font-black">₹{order.total.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <span className={`px-3.5 py-1 text-[9px] font-mono tracking-widest uppercase font-extrabold border ${
                        order.status === 'Processing' || order.status === 'Completed'
                          ? 'bg-green-600/10 border-green-500 text-green-400'
                          : 'bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37]'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>

                  {/* Tracking Milestones Steps Map */}
                  <div className="p-6 md:p-8 space-y-8">
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase font-bold">
                        Live Transport Tracking Events • Trace code: {order.trackingNumber}
                      </h4>
                      <p className="text-[11.5px] font-mono text-white/50 tracking-wider">
                        Latest event: "{latestEvent.description}"
                      </p>
                    </div>

                    {/* Step bar */}
                    <div className="grid grid-cols-4 gap-4 relative">
                      <div className="absolute top-4 left-1/8 right-1/8 h-[2.5px] bg-white/5 z-0" />
                      
                      {/* Event 1 Accepted */}
                      <div className="flex flex-col items-center text-center z-10">
                        <div className="w-8 h-8 rounded-full bg-green-950 border border-green-500 flex items-center justify-center text-green-400">
                          <CheckCircle className="w-4 h-4" />
                        </div>
                        <span className="text-[9px] font-mono text-white tracking-widest block uppercase mt-2 font-bold">Accepted</span>
                        <span className="text-[7.5px] font-mono text-white/30 tracking-wider block">Atelier registered.</span>
                      </div>

                      {/* Event 2 Processing */}
                      <div className="flex flex-col items-center text-center z-10">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                          order.status !== 'Pending'
                            ? 'bg-green-950 border-green-500 text-green-400'
                            : 'bg-[#181818] border-white/10 text-white/30'
                        }`}>
                          {order.status !== 'Pending' ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                        </div>
                        <span className="text-[9px] font-mono tracking-widest block uppercase mt-2 font-bold">Quality Boxed</span>
                        <span className="text-[7.5px] font-mono text-white/30 tracking-wider block">Hanger checked.</span>
                      </div>

                      {/* Event 3 Dispatched */}
                      <div className="flex flex-col items-center text-center z-10">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                          order.status === 'Dispatched' || order.status === 'Completed'
                            ? 'bg-green-950 border-green-500 text-green-400'
                            : 'bg-[#181818] border-white/10 text-white/30'
                        }`}>
                          {order.status === 'Dispatched' || order.status === 'Completed' ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                        </div>
                        <span className="text-[9px] font-mono tracking-widest block uppercase mt-2 font-bold">Dispatched</span>
                        <span className="text-[7.5px] font-mono text-white/30 tracking-wider block">Courier transit.</span>
                      </div>

                      {/* Event 4 Delivered */}
                      <div className="flex flex-col items-center text-center z-10">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                          order.status === 'Completed'
                            ? 'bg-green-950 border-green-500 text-green-400'
                            : 'bg-[#181818] border-white/10 text-white/30'
                        }`}>
                          {order.status === 'Completed' ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                        </div>
                        <span className="text-[9px] font-mono tracking-widest block uppercase mt-2 font-bold font-bold">Delivered</span>
                        <span className="text-[7.5px] font-mono text-white/30 tracking-wider block">Signed secure.</span>
                      </div>
                    </div>
                  </div>

                  {/* Items purchased */}
                  <div className="p-5 space-y-3.5 bg-[#0F0F0F]">
                    <span className="text-[8px] font-mono text-white/30 tracking-widest block uppercase">SHIPMENT CONTENTS</span>
                    {order.items.map((it) => (
                      <div key={it.id} className="flex justify-between items-center py-2 border-b border-white/5 last:border-none">
                        <div className="flex items-center space-x-3 text-left">
                          <img 
                            src={it.product.images[0]} 
                            alt={it.product.name} 
                            referrerPolicy="no-referrer"
                            className="w-8 aspect-[3/4] object-cover bg-zinc-800" 
                          />
                          <div>
                            <span className="text-[10.5px] font-sans text-white/90 font-medium uppercase">{it.product.name}</span>
                            <span className="text-[8.5px] font-mono text-[#D4AF37] tracking-widest block uppercase">SIZE {it.selectedSize} • QTY: {it.quantity}</span>
                          </div>
                        </div>
                        <span className="text-xs font-mono text-white/80">₹{(it.product.price * it.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Address Details */}
                  <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs font-sans tracking-wide leading-relaxed">
                    <div className="space-y-1 bg-black/45 p-4 border border-white/5">
                      <span className="text-[8.5px] font-mono text-white/40 tracking-widest uppercase block mb-1">CUSTODIAN SHIPPING TARGET</span>
                      <p className="text-white/95 font-semibold uppercase">{order.shippingAddress?.fullName || user.fullName}</p>
                      <p className="text-white/55 font-light">{order.shippingAddress?.street}</p>
                      <p className="text-white/55 font-light">{order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.zipCode}</p>
                      <p className="text-white/40 font-light font-mono text-[9px]">Contact: {order.shippingAddress?.phone || user.phone}</p>
                    </div>

                    <div className="bg-[#D4AF37]/5 p-4 border border-[#D4AF37]/20 flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="text-[8px] font-mono text-[#D4AF37] tracking-widest uppercase block mb-1">ATELIER STYLING SUGGESTION FOR THIS OUTFIT</span>
                        <p className="text-white/85 text-[11px] font-light leading-relaxed">
                          Because you acquired these beautiful pieces, we recommend layering them half-tucked with our Obsidian Wide-Leg Tailored Pleated Trousers (p4) for continuous length silhouettes.
                        </p>
                      </div>
                      <div className="flex items-center space-x-1.5 text-[#D4AF37] font-mono text-[9px] uppercase tracking-widest font-bold mt-4">
                        <span>Explore pairing options inside AI stylist tab</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
        // Settings Tab
        <div className="bg-[#121212] border border-white/5 p-6 md:p-10 space-y-6">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h3 className="text-sm font-mono tracking-[0.25em] text-[#D4AF37] font-bold uppercase">PHYSICAL CREDENTIALS DOCK</h3>
            <button
              id="edit-profile-action-btn"
              onClick={() => { if (isEditing) { handleSaveProfile(); } else { setIsEditing(true); } }}
              className="px-4 py-2 bg-transparent border border-[#D4AF37]/50 hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 text-[9px] font-mono tracking-widest text-[#D4AF37] uppercase flex items-center space-x-1.5 cursor-pointer"
            >
              {isEditing ? (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>DEPOSIT CHANGES</span>
                </>
              ) : (
                <>
                  <Edit className="w-3.5 h-3.5" />
                  <span>EDIT ADDRESS</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-left">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[8px] font-mono text-white/30 tracking-widest uppercase block">Registered Unified ID</label>
                <div className="p-3 bg-black/40 border border-white/5 text-white/50 font-mono tracking-widest uppercase">
                  {user.id}
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[8px] font-mono text-white/30 tracking-widest uppercase block">Email Address</label>
                <div className="p-3 bg-black/40 border border-white/5 text-white/95 font-mono tracking-widest">
                  {user.email}
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[8px] font-mono text-white/30 tracking-widest uppercase block">Full Registered Title</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full bg-black/40 text-xs text-white uppercase font-mono tracking-widest border border-[#D4AF37]/50 focus:border-[#D4AF37] p-3 outline-none"
                  />
                ) : (
                  <div className="p-3 bg-black/40 border border-white/5 text-white uppercase font-mono tracking-widest">
                    {user.fullName}
                  </div>
                )}
              </div>
              <div className="space-y-1.5">
                <label className="text-[8px] font-mono text-white/30 tracking-widest uppercase block">Personal Contact Mobile</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    className="w-full bg-black/40 text-xs text-white font-mono tracking-widest border border-[#D4AF37]/50 focus:border-[#D4AF37] p-3 outline-none"
                    placeholder="+91 XXXXX XXXXX"
                  />
                ) : (
                  <div className="p-3 bg-black/40 border border-white/5 text-white font-mono tracking-widest">
                    {user.phone || "Not populated."}
                  </div>
                )}
              </div>
            </div>

            {/* Address fields */}
            <div className="space-y-4">
              <span className="text-[9px] font-mono tracking-[0.2em] text-[#D4AF37] block font-bold uppercase mb-2">
                SHIPPING DETAILS AND MILITARY POSTS
              </span>
              <div className="space-y-1.5">
                <label className="text-[8px] font-mono text-white/30 tracking-widest uppercase block">Street/Villa/Appt Number</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={streetInput}
                    onChange={(e) => setStreetInput(e.target.value)}
                    className="w-full bg-black/40 text-xs text-white border border-[#D4AF37]/50 focus:border-[#D4AF37] p-3 outline-none"
                    placeholder="DLF Phase 3 Villa"
                  />
                ) : (
                  <div className="p-3 bg-black/40 border border-white/5 text-white/95">{user.address?.street || "No street address."}</div>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[8px] font-mono text-white/30 tracking-widest uppercase block">City</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={cityInput}
                      onChange={(e) => setCityInput(e.target.value)}
                      className="w-full bg-black/40 text-xs text-white border border-[#D4AF37]/50 focus:border-[#D4AF37] p-3 outline-none"
                      placeholder="Gurugram"
                    />
                  ) : (
                    <div className="p-3 bg-black/40 border border-white/5 text-white/95">{user.address?.city || "Empty"}</div>
                  )}
                </div>
                <div className="space-y-1.5">
                  <label className="text-[8px] font-mono text-white/30 tracking-widest uppercase block">State</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={stateInput}
                      onChange={(e) => setStateInput(e.target.value)}
                      className="w-full bg-black/40 text-xs text-white border border-[#D4AF37]/50 focus:border-[#D4AF37] p-3 outline-none"
                      placeholder="Haryana"
                    />
                  ) : (
                    <div className="p-3 bg-black/40 border border-white/5 text-white/95">{user.address?.state || "Empty"}</div>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[8px] font-mono text-white/30 tracking-widest uppercase block">Zip Pin Code Code</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={zipInput}
                    onChange={(e) => setZipInput(e.target.value)}
                    className="w-[150px] bg-black/40 text-xs text-white border border-[#D4AF37]/50 focus:border-[#D4AF37] p-3 font-mono outline-none"
                    placeholder="122002"
                  />
                ) : (
                  <div className="p-3 bg-black/40 border border-white/5 text-white/95 font-mono">{user.address?.zipCode || "Empty"}</div>
                )}
              </div>

              <div className="p-4 bg-zinc-900 border border-white/5 flex items-start space-x-2.5 pt-4 text-[11px] font-mono text-white/40 tracking-wider">
                <ShieldCheck className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <span>
                  These details are verified for exclusive complimentary couture physical packaging shipment dispatches.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
