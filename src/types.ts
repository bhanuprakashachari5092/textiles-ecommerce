/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  description: string;
  images: string[];
  category: string;
  rating: number;
  reviewsCount: number;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  sizes: string[];
  stock: number;
  glowColor?: string;
  tag?: string;
}

export interface CartItem {
  id: string; // unique item representation id (productId + size)
  product: Product;
  quantity: number;
  selectedSize: string;
}

export interface Address {
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: string; // Dynamic statuses: 'Pending' | 'Processing' | 'Dispatched' | 'Completed' | 'Cancelled'
  paymentMethod: 'COD' | 'Razorpay';
  createdAt: string;
  shippingAddress: Address;
  trackingNumber?: string;
  trackingEvents?: { status: string; date: string; description: string }[];
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  address?: Address;
  wishlist: string[]; // List of product IDs
  orders: Order[];
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'flat' | 'fixed';
  value: number;
  minAmount: number;
  description: string;
}

export interface SystemMetrics {
  totalSales: number;
  totalOrders: number;
  averageOrderValue: number;
  totalProducts: number;
  lowStockCount: number;
  recentOrdersCount: number;
}
