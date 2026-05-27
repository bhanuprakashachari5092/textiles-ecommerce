/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { INITIAL_PRODUCTS, INITIAL_COUPONS } from "./src/data";
import { Product, Order, UserProfile, Coupon, Address } from "./src/types";

// Setup Server
const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory Database for Persistence during dev runtime
let products: Product[] = [...INITIAL_PRODUCTS];
let coupons: Coupon[] = [...INITIAL_COUPONS];
let orders: Order[] = [
  {
    id: "7M-ORD-88219",
    items: [
      {
        id: "p1-M",
        product: INITIAL_PRODUCTS[0],
        quantity: 1,
        selectedSize: "M"
      },
      {
        id: "p4-L",
        product: INITIAL_PRODUCTS[3],
        quantity: 1,
        selectedSize: "L"
      }
    ],
    subtotal: 24998,
    discount: 2000,
    shipping: 0,
    total: 22998,
    status: "Processing",
    paymentMethod: "Razorpay",
    createdAt: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
    shippingAddress: {
      fullName: "Kabir Malhotra",
      street: "DLF Phase 3, Boulevard Road, Villa 4C",
      city: "Gurugram",
      state: "Haryana",
      zipCode: "122002",
      phone: "+91 98765 43210"
    },
    trackingNumber: "IN-DMM-88219001",
    trackingEvents: [
      { status: "Accepted", date: new Date(Date.now() - 35 * 3600 * 1000).toISOString(), description: "Atelier package created and registered at Gurugram Hub." },
      { status: "Processing", date: new Date(Date.now() - 24 * 3600 * 1000).toISOString(), description: "Passed quality assurance and wrapped in black linen container boxes." }
    ]
  }
];

let currentUser: UserProfile = {
  id: "u1",
  email: "kh2kgaming@gmail.com",
  fullName: "Kabir Malhotra",
  phone: "+91 98765 43210",
  address: {
    fullName: "Kabir Malhotra",
    street: "DLF Phase 3, Boulevard Road, Villa 4C",
    city: "Gurugram",
    state: "Haryana",
    zipCode: "122002",
    phone: "+91 98765 43210"
  },
  wishlist: ["p1", "p4"],
  orders: []
};

// Sync orders directly to user context
currentUser.orders = orders;

// Init Gemini client gracefully (fails fast with clear simulated output if key is missing)
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (aiClient) return aiClient;
  const key = process.env.GEMINI_API_KEY;
  if (!key || key.includes("MY_GEMINI_API_KEY") || key === "") {
    return null;
  }
  try {
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    return aiClient;
  } catch (err) {
    console.error("Failed to initialize GoogleGenAI:", err);
    return null;
  }
}

// ============================================
// API ROUTES
// ============================================

// --- Auth Endpoints ---
app.post("/api/auth/signin", (req, res) => {
  const { email, password } = req.body;
  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }
  
  // Simulated OTP / sign in: if email correct, login
  currentUser.email = email;
  if (email.startsWith("admin")) {
    currentUser.fullName = "Admin Custodian";
  }
  return res.json({
    success: true,
    user: currentUser,
    token: "mock-jwt-token-dmm"
  });
});

app.post("/api/auth/signup", (req, res) => {
  const { email, fullName, phone, address } = req.body;
  if (!email || !fullName) {
    return res.status(400).json({ error: "Missing required contact details" });
  }
  currentUser = {
    id: "u" + Date.now(),
    email,
    fullName,
    phone: phone || "",
    address: address || undefined,
    wishlist: [],
    orders: []
  };
  return res.json({ success: true, user: currentUser, token: "mock-jwt-token-dmm" });
});

app.post("/api/auth/otp-send", (req, res) => {
  const { email } = req.body;
  return res.json({ success: true, message: `OTP sent to ${email} successfully. Code: 7M77` });
});

app.post("/api/auth/otp-verify", (req, res) => {
  const { code } = req.body;
  if (code === "7M77" || code === "7777" || code === "1234") {
    return res.json({ success: true, user: currentUser, token: "mock-jwt-token-dmm" });
  }
  return res.status(400).json({ error: "Incorrect verification code. Try again." });
});

app.get("/api/auth/profile", (req, res) => {
  return res.json(currentUser);
});

app.post("/api/auth/profile-update", (req, res) => {
  const { fullName, phone, address } = req.body;
  currentUser.fullName = fullName || currentUser.fullName;
  currentUser.phone = phone || currentUser.phone;
  currentUser.address = address || currentUser.address;
  return res.json({ success: true, user: currentUser });
});

// --- Store/Products Endpoints ---
app.get("/api/products", (req, res) => {
  return res.json(products);
});

app.post("/api/products/admin-add", (req, res) => {
  const newProduct: Product = {
    ...req.body,
    id: "p" + (products.length + 1),
    reviewsCount: 0,
    rating: 5.0
  };
  products.push(newProduct);
  return res.json({ success: true, product: newProduct, products });
});

app.post("/api/products/admin-edit", (req, res) => {
  const updatedProduct: Product = req.body;
  products = products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
  return res.json({ success: true, product: updatedProduct, products });
});

app.delete("/api/products/:id", (req, res) => {
  const { id } = req.params;
  products = products.filter(p => p.id !== id);
  return res.json({ success: true, message: "Product deleted", products });
});

// --- Wishlist Sync ---
app.post("/api/wishlist/toggle", (req, res) => {
  const { productId } = req.body;
  if (currentUser.wishlist.includes(productId)) {
    currentUser.wishlist = currentUser.wishlist.filter(id => id !== productId);
  } else {
    currentUser.wishlist.push(productId);
  }
  return res.json({ success: true, wishlist: currentUser.wishlist });
});

// --- Coupons Endpoints ---
app.get("/api/coupons", (req, res) => {
  res.json(coupons);
});

app.post("/api/coupons/admin-add", (req, res) => {
  const newCoupon: Coupon = req.body;
  coupons.push(newCoupon);
  res.json({ success: true, coupons });
});

app.post("/api/coupons/validate", (req, res) => {
  const { code, amount } = req.body;
  const coupon = coupons.find(c => c.code.toUpperCase() === code.toUpperCase());
  if (!coupon) {
    return res.status(404).json({ error: "Invalid coupon code." });
  }
  if (amount < coupon.minAmount) {
    return res.status(400).json({ error: `Coupon requires minimum order of ₹${coupon.minAmount}` });
  }
  return res.json({ success: true, coupon });
});

// --- Orders / Checkout System ---
app.get("/api/orders", (req, res) => {
  return res.json(orders);
});

app.post("/api/orders/create", (req, res) => {
  const { items, subtotal, discount, shipping, total, paymentMethod, address } = req.body;
  
  if (!items || items.length === 0) {
    return res.status(400).json({ error: "Cannot create order with an empty cart." });
  }

  // Decrement product inventory
  items.forEach((item: any) => {
    const product = products.find(p => p.id === item.product.id);
    if (product) {
      product.stock = Math.max(0, product.stock - item.quantity);
    }
  });

  const orderId = `7M-ORD-${Math.floor(10000 + Math.random() * 90000)}`;
  const trackingNum = `IN-DMM-${Math.floor(100000 + Math.random() * 900000)}`;
  
  const newOrder: Order = {
    id: orderId,
    items,
    subtotal,
    discount,
    shipping,
    total,
    status: paymentMethod === 'Razorpay' ? 'Processing' : 'Pending',
    paymentMethod,
    createdAt: new Date().toISOString(),
    shippingAddress: address,
    trackingNumber: trackingNum,
    trackingEvents: [
      { status: "Accepted", date: new Date().toISOString(), description: `Atelier luxury packing registered under ID ${orderId}.` }
    ]
  };

  orders.unshift(newOrder);
  currentUser.orders.unshift(newOrder);

  return res.json({ success: true, order: newOrder });
});

// Update order status (Admin)
app.post("/api/orders/update-status", (req, res) => {
  const { orderId, status } = req.body;
  orders = orders.map(ord => {
    if (ord.id === orderId) {
      const updatedEvents = [...(ord.trackingEvents || [])];
      updatedEvents.push({
        status,
        date: new Date().toISOString(),
        description: `Order status changed to ${status} by DMM Textiles fulfillment team.`
      });
      return { ...ord, status, trackingEvents: updatedEvents };
    }
    return ord;
  });
  
  // Update currentUser too if order matches
  currentUser.orders = currentUser.orders.map(ord => {
    if (ord.id === orderId) {
      const updatedEvents = [...(ord.trackingEvents || [])];
      updatedEvents.push({
        status,
        date: new Date().toISOString(),
        description: `Order status changed to ${status} by DMM Textiles fulfillment team.`
      });
      return { ...ord, status, trackingEvents: updatedEvents };
    }
    return ord;
  });

  return res.json({ success: true, orders });
});

// --- AI INTELLIGENT ACTIONS ---

// AI Chatbot supporting Stylist / Size Care queries
app.post("/api/ai/chat", async (req, res) => {
  const { message, chatHistory } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Please provide a query." });
  }

  const systemInstruction = 
    `You are 'DMM TEXTILES AI Stylist', an elegant, articulate, and elite wardrobe consultant for 'DMM TEXTILES' (Premium Modern Luxury Fashion Brand).
    Key instructions:
    1. Respond with tailored, luxury fashion expertise, offering visual pairings, material explanations (organic linen, 22-momme Mulberry silk, double-mercerized Egyptian cotton, heavy double-faced knitting), and customized sizing consultation.
    2. Speak with high composure and prestige. Keep answers concise, helpful, and organized using bullet points if needed.
    3. Refer explicitly to our catalog products when styling:
       - 'p1': Obsidian Oversized Atelier Blazer (₹14,999) - double-breasted premium Italian wool, silk lining.
       - 'p2': Structured Heavyweight Hoodie (₹8,999) - 650GSM organic dual-faced cotton.
       - 'p3': Belgian Organic Raw Linen Shirt (₹6,499) - washed organic Belgian linen.
       - 'p4': Tailored Wide-Leg Pleated Trousers (₹9,999) - double pleats, Italian structured drape.
       - 'p5': Liquid Silk Satin Atelier Shirt (₹11,499) - heavy 22-momme liquid mulberry silk, French cuffs.
       - 'p6': Ecru Cashmere Cable Sweater (₹18,999) - pure cashmere cable-knit.
       - 'p7': Fine Mercerized Cotton Premium Tee (₹3,499) - double-mercerized soft sheen.
       - 'p8': Modern Wool Duster Trench Coat (₹24,999) - structured heavy double-breasted trench.
    4. If the user asks about sizing advice, explain that M fits chest 38-40in, L fits 41-43in, XL fits 44-46in. For relaxed drapes, suggest regular sizing. For oversized atelier fittings (p1 and p8), suggest sizing down.`;

  const client = getGeminiClient();
  if (!client) {
    // Generate simulated premium AI stylist response
    const lowercaseMsg = message.toLowerCase();
    let mockStylistResponse = "Drafting simulated response... ";
    
    if (lowercaseMsg.includes("size") || lowercaseMsg.includes("fit")) {
      mockStylistResponse = `**Atelier Sizing Consultation**: For the luxurious **DMM Obsidian Oversized Atelier Blazer (p1)**, we recommend ordering one size down from your usual fit to maintain comfortable structural shoulders while retaining the clean fluid drape. For our **Structured Heavyweight Knit Hoodie (p2)**, the fit is authority-relaxed; we advise choosing your standard size (M fits 38-40" chest, L fits 41-43" chest, XL fits 44-46"). Would you like me to suggest some customized pairings for these silhouettes?`;
    } else if (lowercaseMsg.includes("silk") || lowercaseMsg.includes("shirt") || lowercaseMsg.includes("p5")) {
      mockStylistResponse = `The **Liquid Silk Satin Atelier Shirt (p5)** is an artistic masterwork, handcrafted from heavy **22-momme pure Mulberry silk** for unprecedented drape structure. I highly recommend layering it underneath the **Obsidian Oversized Atelier Blazer (p1)** and pairing with our signature **Wide-Leg Pleated Trousers (p4)** in obsidian black, creating an arresting, uniform modern monochrome profile.`;
    } else if (lowercaseMsg.includes("lin") || lowercaseMsg.includes("summer") || lowercaseMsg.includes("p3")) {
      mockStylistResponse = `For exquisite summer styling, our **Belgian Organic Raw Linen Shirt (p3)** is completely unmatched. Spun from organic Belgian flax, double-washed for an immediate soft touch. Try styling it half-buttoned over the **Fine Mercerized Cotton Premium Tee (p7)** in soft ecru, paired with custom tailored sandals for architectural elegance.`;
    } else {
      mockStylistResponse = `Greetings. As your **DMM TEXTILES AI Stylist**, I am delighted to assist. For an arresting visual presence, we suggest styling the structured **Obsidian double-breasted Atelier Blazer (p1)** back-to-back with our **Wide-Leg Pleated Trousers (p4)**. This pairing crafts a sophisticated, continuous aesthetic drape. Is there a specific occasion or organic fabric profile you would like to explore today?`;
    }
    return res.json({ text: mockStylistResponse, simulated: true });
  }

  try {
    const formattedHistory = (chatHistory || []).map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.text }]
    }));
    
    formattedHistory.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedHistory,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return res.json({ text: response.text || "Apologies, the atelier stylist is contemplating a design pattern. Please ask again." });
  } catch (err: any) {
    console.error("Gemini AI Chat Error:", err);
    return res.status(500).json({ error: "Atelier AI connection timed out. Using simulated advisor.", details: err.message });
  }
});

// AI Search Suggestion
app.post("/api/ai/search-suggestions", async (req, res) => {
  const { query } = req.body;
  if (!query || query.length < 2) {
    return res.json({ suggestions: [] });
  }

  // Find exact tags or categories, or run a clean local suggestion mapping
  const matches = products.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) || 
    p.description.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  );
  
  const suggestions = matches.map(m => ({
    productId: m.id,
    name: m.name,
    category: m.category,
    price: m.price
  }));

  return res.json({ suggestions });
});

// AI Product Recommendations Engine
app.post("/api/ai/recommendations", async (req, res) => {
  const { preferences, cartProductIds } = req.body;
  
  const client = getGeminiClient();
  if (!client) {
    // Return high value suggestions smartly
    let suggestedIds = ["p1", "p4", "p5"]; // Default premium aesthetic outfit
    if (cartProductIds && cartProductIds.includes("p1")) {
      suggestedIds = ["p4", "p5", "p8"]; // Add trousers, silk shirt, trench
    } else if (cartProductIds && cartProductIds.includes("p3")) {
      suggestedIds = ["p7", "p4"]; // Add mercerized tee, tailored trousers
    }
    const recProducts = products.filter(p => suggestedIds.includes(p.id));
    return res.json({ 
      products: recProducts,
      reasoning: "Crafting a sophisticated architectural silhouette combining high-structure Italian jackets with high-sheen liquid linens and pleat finishes.",
      simulated: true 
    });
  }

  try {
    const prompt = `Identify the 3 best matching products from this luxury fashion catalog to recommend to a client whose visual interest profiles are: "${preferences || 'Aesthetic monochrome luxury'}" or who has cart items: "${(cartProductIds || []).join(', ')}".
    
    Catalog available:
    ${JSON.stringify(products.map(p => ({ id: p.id, name: p.name, desc: p.description, category: p.category })))}
    
    You MUST respond in clean JSON format matching this schema:
    {
      "recommendedIds": ["id1", "id2", "id3"],
      "reasoning": "A short, beautiful personal visual stylist explanation of why these silhouettes connect to their interests or existing clothing selections."
    }`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            reasoning: { type: Type.STRING }
          },
          required: ["recommendedIds", "reasoning"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    const recProducts = products.filter(p => (result.recommendedIds || []).includes(p.id));
    
    return res.json({ 
      products: recProducts.length > 0 ? recProducts : products.slice(0, 3), 
      reasoning: result.reasoning || "Curation tailored specifically for matching atelier draping." 
    });
  } catch (e) {
    console.error("AI Recommendations error:", e);
    return res.json({ products: products.slice(0, 3), reasoning: "Handselected DMM TEXTILES bestseller garments." });
  }
});

// AI Fashion Trend Insights (Self-Generating dashboard highlights)
app.get("/api/ai/dashboard-trends", async (req, res) => {
  const client = getGeminiClient();
  const baseTrends = {
    topCategory: "MONOCHROME CONCEPT (42% increase in sales)",
    suggestedPromo: "Celebrate structural drapery with code ATELIER30",
    insights: "Client interest has rapidly shifted from traditional utility wear to high-weight (650GSM) luxury organic knits and loose French-cuff Mulberry silk shirts. Minimal layering is key for this seasonal cohort."
  };

  if (!client) {
    return res.json({ ...baseTrends, simulated: true });
  }

  try {
    const prompt = "Analyze immediate global runway data for high-end boutique stores (Zara Studio, Snitch Luxe, H&M Atelier, Off Duty, and premium streetwear). Return a brief, extremely high-end seasonal merchandising dashboard recommendation for our luxury store owner (DMM TEXTILES garments). Respond in JSON containing 'topCategory', 'suggestedPromo', and 'insights'.";
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topCategory: { type: Type.STRING },
            suggestedPromo: { type: Type.STRING },
            insights: { type: Type.STRING }
          },
          required: ["topCategory", "suggestedPromo", "insights"]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json(parsed);
  } catch (err) {
    return res.json(baseTrends);
  }
});

// ============================================
// VITE OR STATIC MIDDLEWARE SETUP
// ============================================

async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    // Dev Mode - Setup Vite
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    
    // Mount Vite dev middlewares
    app.use(vite.middlewares);
  } else {
    // Production Mode - Serve Static Bundle
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    
    // Fallback everything to index.html for SPA router
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[DMM TEXTILES Server] Running securely on port ${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Critical error during server boot:", err);
});
