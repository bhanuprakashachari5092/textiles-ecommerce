/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShoppingBag, Heart, ArrowRight, BookOpen, AlertCircle, TrendingUp, RefreshCw, Layers } from 'lucide-react';

// Import Types
import { Product, CartItem, Order, Coupon, UserProfile } from './types';

// Import Mock Initial Data
import { INITIAL_PRODUCTS, INITIAL_COUPONS } from './data';

// Import Modular Components
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import CategoriesGrid from './components/CategoriesGrid';
import ProductCard from './components/ProductCard';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import ReviewsSlider from './components/ReviewsSlider';
import LuxuryBenefits from './components/LuxuryBenefits';
import InstagramGallery from './components/InstagramGallery';
import AuthModal from './components/AuthModal';
import Chatbot from './components/Chatbot';
import CustomerDashboard from './components/CustomerDashboard';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';

export default function App() {
  // Store lists fetched dynamically from the full stack backend server
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [orders, setOrders] = useState<Order[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);

  // Layout UI navigation togglers
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Modal togglers
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  // Cart and Wishlist items lists
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Page scrolling reveal layout limits
  const [scrolledProductsCount, setScrolledProductsCount] = useState(6);

  // Synchronize data on render mount
  useEffect(() => {
    async function initData() {
      try {
        // Retrieve products list
        const prodRes = await fetch('/api/products');
        if (prodRes.ok) {
          const prodData = await prodRes.ok ? await prodRes.json() : INITIAL_PRODUCTS;
          setProducts(prodData);
        }

        // Retrieve coupons list
        const coupRes = await fetch('/api/coupons');
        if (coupRes.ok) {
          const coupData = await coupRes.json();
          setCoupons(coupData);
        }

        // Retrieve orders list
        const ordRes = await fetch('/api/orders');
        if (ordRes.ok) {
          const ordData = await ordRes.json();
          setOrders(ordData);
        }

        // Retrieve user profile if logged JWT exists
        const profRes = await fetch('/api/auth/profile');
        if (profRes.ok) {
          const userProfile = await profRes.json();
          if (userProfile && userProfile.email) {
            setUser(userProfile);
            setWishlist(userProfile.wishlist || []);
            // Sync orders too
            if (userProfile.orders) {
              setOrders(userProfile.orders);
            }
          }
        }
      } catch (err) {
        console.warn("Could not synchronize dynamic mock database on server boot - fallback configurations active.");
        // Fallback default state syncing from hardcoded list
        setProducts(INITIAL_PRODUCTS);
        setCoupons(INITIAL_COUPONS);
      }
    }
    initData();
  }, []);

  // Sync Wishlist array to profile database on server
  const syncWishlistWithDb = async (newWish: string[]) => {
    setWishlist(newWish);
    if (!user) return;
    try {
      // Simulate real-time toggle dispatch onto database mapping
      await fetch('/api/wishlist/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: newWish[newWish.length - 1] })
      });
    } catch (e) {
      console.warn("Wishlist toggle occurred securely local.");
    }
  };

  const handleToggleWishlist = (productId: string) => {
    if (wishlist.includes(productId)) {
      const updated = wishlist.filter(id => id !== productId);
      syncWishlistWithDb(updated);
    } else {
      const updated = [...wishlist, productId];
      syncWishlistWithDb(updated);
    }
  };

  // Cart operations
  const handleAddToCart = (product: Product, size: string) => {
    const itemId = `${product.id}-${size}`;
    const existing = cart.find(it => it.id === itemId);
    if (existing) {
      const updated = cart.map(it => it.id === itemId ? { ...it, quantity: it.quantity + 1 } : it);
      setCart(updated);
    } else {
      setCart([...cart, { id: itemId, product, quantity: 1, selectedSize: size }]);
    }
    // Automatically reveal the shopping cart overlay drawer
    setCartOpen(true);
  };

  const handleUpdateQuantity = (itemId: string, newQty: number) => {
    const updated = cart.map(it => it.id === itemId ? { ...it, quantity: newQty } : it);
    setCart(updated);
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCart(cart.filter(it => it.id !== itemId));
  };

  // Secure checkout submit callback
  const handleSubmitCheckout = async (paymentMethod: 'COD' | 'Razorpay', coupon: Coupon | null, discountAmount: number) => {
    const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    const shipping = subtotal > 10000 || subtotal === 0 ? 0 : 500;
    const totalAmount = Math.max(0, subtotal - discountAmount + shipping);

    const orderPayload = {
      items: cart,
      subtotal,
      discount: discountAmount,
      shipping,
      total: totalAmount,
      paymentMethod,
      address: user?.address || {
        fullName: user?.fullName || "Guest Purchase",
        street: "DMM Textiles Boutique HQ, Floor 1",
        city: "Mumbai",
        state: "Maharashtra",
        zipCode: "400001",
        phone: user?.phone || "+91 XXXXX XXXXX"
      }
    };

    try {
      const res = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        // Refetch newest orders database
        setOrders(prev => [data.order, ...prev]);
        // Refetch products database in case stock decreased
        const prodRes = await fetch('/api/products');
        if (prodRes.ok) {
          const latestProds = await prodRes.json();
          setProducts(latestProds);
        }
        // Empty local cart
        setCart([]);
      }
    } catch (err) {
      // Offline fallback simulator
      const simulatedOrder: Order = {
        id: `7M-ORD-${Math.floor(10000 + Math.random() * 90000)}`,
        items: cart,
        subtotal,
        discount: discountAmount,
        shipping,
        total: totalAmount,
        status: paymentMethod === 'Razorpay' ? 'Processing' : 'Pending',
        paymentMethod,
        createdAt: new Date().toISOString(),
        shippingAddress: orderPayload.address,
        trackingNumber: `IN-DMM-${Math.floor(100000 + Math.random() * 900000)}`,
        trackingEvents: [
          { status: "Accepted", date: new Date().toISOString(), description: "Bespoke transaction recorded sandbox." }
        ]
      };
      setOrders(prev => [simulatedOrder, ...prev]);
      setCart([]);
    }
  };

  // Profile updating
  const handleUpdateProfileDetails = async (name: string, phone: string, address: any) => {
    try {
      const res = await fetch('/api/auth/profile-update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: name, phone, address })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUser(data.user);
      }
    } catch (e) {
      if (user) {
        setUser({ ...user, fullName: name, phone, address });
      }
    }
  };

  // AUTH STATE ACTIONS
  const handleLoginSuccess = (authenticatedUser: UserProfile) => {
    setUser(authenticatedUser);
    setWishlist(authenticatedUser.wishlist || []);
    // Sync historical orders list
    if (authenticatedUser.orders && authenticatedUser.orders.length > 0) {
      setOrders(authenticatedUser.orders);
    }
    // Transition viewport straight to tracking tab
    setActiveTab('dashboard');
  };

  const handleLogoutAction = () => {
    setUser(null);
    setWishlist([]);
    setActiveTab('home');
  };

  // ADMIN ACTION PASSES
  const handleAdminAddProduct = async (newProduct: any) => {
    try {
      const res = await fetch('/api/products/admin-add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setProducts(data.products);
      }
    } catch (err) {
      const simulatedProduct: Product = {
        ...newProduct,
        id: "p" + (products.length + 1),
        reviewsCount: 0,
        rating: 5.0
      };
      setProducts([...products, simulatedProduct]);
    }
  };

  const handleAdminEditProduct = async (updatedProduct: Product) => {
    try {
      const res = await fetch('/api/products/admin-edit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProduct)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setProducts(data.products);
      }
    } catch (err) {
      setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    }
  };

  const handleAdminDeleteProduct = async (productId: string) => {
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setProducts(data.products);
      }
    } catch (err) {
      setProducts(products.filter(p => p.id !== productId));
    }
  };

  const handleAdminAddCoupon = async (newCoupon: Coupon) => {
    try {
      const res = await fetch('/api/coupons/admin-add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCoupon)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setCoupons(data.coupons);
      }
    } catch (err) {
      setCoupons([...coupons, newCoupon]);
    }
  };

  const handleAdminUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      const res = await fetch('/api/orders/update-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, status })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setOrders(data.orders);
        if (user) {
          user.orders = data.orders;
        }
      }
    } catch (err) {
      // Simulated status changes locally
      setOrders(orders.map(ord => ord.id === orderId ? { ...ord, status } : ord));
    }
  };

  // Catalog Filters computation
  const filteredProducts = products.filter(p => {
    if (selectedCategory === 'all') return true;
    return p.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  const featuredBestsellingProducts = products.filter(p => p.tag === 'Bestseller');
  const newArrivalsProducts = products.filter(p => p.tag === 'New Arrival' || p.price > 12000);

  // Trigger quick zoom views
  const handleQuickViewOpen = (p: Product) => {
    setSelectedProduct(p);
    setQuickViewOpen(true);
  };

  const handleTriggerWishlistCartDraw = () => {
    alert("Check wishlist selection drapes! Products can be added straight to secure checkout bag using hovering cards.");
  };

  return (
    <div id="dmm-applet-root" className="min-h-screen w-full bg-[#0F0F0F] text-white font-sans antialiased overflow-x-hidden selection:bg-[#D4AF37] selection:text-black">
      
      {/* Dynamic Scrolling Announcement ticker */}
      <AnnouncementBar />

      {/* Global glassmorphism Navigation bar */}
      <Navbar
        wishlistCount={wishlist.length}
        cartCount={cart.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => alert(`Your Wishlist has ${wishlist.length} items. Select items below to layer them.`)}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenDashboard={() => setActiveTab('dashboard')}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onLogout={handleLogoutAction}
        products={products}
        onOpenQuickView={handleQuickViewOpen}
      />

      {/* COMPONENT RENDER PIPELINE */}
      <AnimatePresence mode="wait">
        <motion.main
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.5 }}
          className="flex-1"
        >
          {activeTab === 'home' && (
            <>
              {/* Cinematic Fullscreen Hero Slider */}
              <HeroSlider onExploreClick={() => {
                const element = document.getElementById('categories-section');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }} />

              {/* Shopping by Chapter Categories grid */}
              <CategoriesGrid
                onSelectCategory={(catId) => setSelectedCategory(catId)}
                selectedCategory={selectedCategory}
              />

              {/* Dynamic Catalog Grid Section */}
              <section id="catalog-section" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5 bg-[#0F0F0F] text-center">
                <div className="mb-12">
                  <span className="text-[10px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase block mb-2 font-bold select-none">
                    BOUTIQUE SELECTION ARCHIVES
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-sans tracking-widest text-white uppercase font-black">
                    {selectedCategory === 'all' ? 'THE FULL TEXTILE CATALOG' : `${selectedCategory.toUpperCase()} COLLECTIONS`}
                  </h2>
                  <div className="w-14 h-[1.5px] bg-[#D4AF37] mx-auto mt-4" />
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="text-center py-12 font-mono text-white/40 tracking-widest uppercase">
                    No custom garments registered under this chapter category.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.slice(0, scrolledProductsCount).map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        isWishlisted={wishlist.includes(product.id)}
                        onToggleWishlist={handleToggleWishlist}
                        onAddToCart={handleAddToCart}
                        onQuickView={handleQuickViewOpen}
                      />
                    ))}
                  </div>
                )}

                {/* Smooth Scroll Reveal Limit Extender */}
                {filteredProducts.length > scrolledProductsCount && (
                  <div className="mt-12 text-center">
                    <button
                      id="load-more-items-btn"
                      onClick={() => setScrolledProductsCount(prev => prev + 3)}
                      className="border border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 text-[#D4AF37] px-8 py-3.5 text-xs font-mono tracking-[0.25em] uppercase font-bold transition-all duration-300"
                    >
                      LOAD MORE ATELIER DESIGNS
                    </button>
                  </div>
                )}
              </section>

              {/* Premium Bestselling Products Carousel section */}
              <section className="py-24 bg-[#0A0A0A] border-t border-white/5 relative">
                <div className="absolute top-1/2 left-4 w-52 h-52 bg-[#D4AF37]/5 rounded-full blur-[80px] pointer-events-none" />
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <span className="text-[9px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase block mb-1 font-bold">
                    ATELIER HIGHLIGHTS
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-sans tracking-widest text-white uppercase font-black mb-12">
                    BEST SELLING GARMENTS
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {featuredBestsellingProducts.slice(0, 4).map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        isWishlisted={wishlist.includes(product.id)}
                        onToggleWishlist={handleToggleWishlist}
                        onAddToCart={handleAddToCart}
                        onQuickView={handleQuickViewOpen}
                      />
                    ))}
                  </div>
                </div>
              </section>

              {/* Luxury reviews slider showcase */}
              <ReviewsSlider />

              {/* Trust badges and trace origin summary */}
              <LuxuryBenefits />

              {/* Social gallery lookbook grid */}
              <InstagramGallery />
            </>
          )}

          {activeTab === 'stylist' && (
            <div className="py-24 text-center max-w-3xl mx-auto px-4 space-y-8">
              <span className="text-[10px] font-mono tracking-[0.3em] text-[#D4AF37] uppercase block mb-1 font-bold">
                EXPERIENCE ATELIER INTELLECTUALS
              </span>
              <h2 className="text-3xl sm:text-5xl font-sans tracking-wide text-white uppercase font-black">
                DMM TEXTILES AI STYLIST
              </h2>
              <div className="w-16 h-[1.5px] bg-[#D4AF37] mx-auto" />
              <p className="text-sm font-sans text-white/50 tracking-wide font-light leading-relaxed max-w-lg mx-auto">
                Discuss visual proportions, bespoke layering pairings, organic textile diagnostics, or get instant sizing suggestions securely. Use our floating interactive guide widget below.
              </p>

              <div className="pt-6 sm:pt-8">
                <button
                  onClick={() => {
                    const bubble = document.getElementById('chatbot-trigger-bubble');
                    if (bubble) bubble.click();
                  }}
                  className="bg-[#D4AF37] hover:bg-white text-black text-xs font-mono tracking-[0.2em] font-bold px-8 py-4 uppercase cursor-pointer transition-colors shadow-[0_4px_15px_rgba(212,175,55,0.3)]"
                >
                  START LIVE STYLIST DIALOGUE NOW
                </button>
              </div>

              {/* Catalog quick look */}
              <div className="bg-[#121212] border border-white/5 p-6 rounded-sm text-left grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 mt-12">
                <div className="space-y-1">
                  <span className="text-[8px] font-mono text-white/30 tracking-widest block uppercase">MULBERRY SILKS</span>
                  <p className="text-xs text-white/70">Washed in pure water at 22-momme depth weights.</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[8px] font-mono text-white/30 tracking-widest block uppercase">ORGANIC FLAX FLOCKS</span>
                  <p className="text-xs text-white/70">Hand-pulled in organic Belgian crops, trace assured.</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[8px] font-mono text-white/30 tracking-widest block uppercase">EGYPTIAN LINING SHEENS</span>
                  <p className="text-xs text-white/70">Mercerized on double spindles for visual luxury finishes.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'dashboard' && user && (
            <CustomerDashboard
              user={user}
              orders={orders}
              onUpdateProfile={handleUpdateProfileDetails}
            />
          )}

          {activeTab === 'admin' && (
            <AdminDashboard
              products={products}
              coupons={coupons}
              orders={orders}
              onAddProduct={handleAdminAddProduct}
              onEditProduct={handleAdminEditProduct}
              onAddCoupon={handleAdminAddCoupon}
              onUpdateOrderStatus={handleAdminUpdateOrderStatus}
              onDeleteProduct={handleAdminDeleteProduct}
            />
          )}
        </motion.main>
      </AnimatePresence>

      {/* Floating Personal AI Stylist Assistant Widget */}
      <Chatbot 
        products={products} 
        onOpenQuickView={handleQuickViewOpen} 
      />

      {/* Shopping Cart Drawer Overlay with coupon validate triggers */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={handleSubmitCheckout}
        user={user}
        onOpenAuth={() => setAuthOpen(true)}
      />

      {/* Detailed quick zoom view modal showcase */}
      <QuickViewModal
        product={selectedProduct}
        isOpen={quickViewOpen}
        onClose={() => { setSelectedProduct(null); setQuickViewOpen(false); }}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      {/* Unified credential access modal popup */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Footer support directory links */}
      <Footer />

    </div>
  );
}
