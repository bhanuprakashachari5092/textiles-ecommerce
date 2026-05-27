/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Coupon } from './types';

export const CATEGORIES = [
  {
    id: 'monochrome',
    name: 'MONOCHROME CONCEPT',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800',
    description: 'Sleek dark palettes and premium black-on-black layering essentials.',
    count: 14
  },
  {
    id: 'tailoring',
    name: 'ESSENTIAL TAILORING',
    image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=800',
    description: 'Structure, refinement, and flawless modern drapery tailored for impact.',
    count: 8
  },
  {
    id: 'linen',
    name: 'LUXURY LINEN',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800',
    description: 'Premium organic Belgian linen featuring relaxed airy luxury weaves.',
    count: 12
  },
  {
    id: 'knitwear',
    name: 'PREMIUM KNITWEAR',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800',
    description: 'Heavyweight ribbed cottons and luxury cashmere blends styled for warmth.',
    count: 9
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Obsidian Oversized Atelier Blazer',
    price: 14999,
    originalPrice: 24999,
    description: 'Crafted from premium Italian wool blanketing, this structured double-breasted blazer delivers perfect shoulder definition, deep visual presence, and a luxurious internal silk satin lining. Features custom engraved horn buttons and double welt pockets.',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=600'
    ],
    category: 'monochrome',
    rating: 4.9,
    reviewsCount: 148,
    isBestseller: true,
    isNewArrival: false,
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 12,
    glowColor: 'rgba(212, 175, 55, 0.15)'
  },
  {
    id: 'p2',
    name: 'Structured Heavyweight Cotton Knit Hoodie',
    price: 8999,
    originalPrice: 15999,
    description: 'A masterpiece of casual luxury. Knitted from 650GSM organic dual-faced cotton. Featuring a seamless heavy structured hood, seamless kangaroo pouch hidden in blind seam, dropped shoulder styling, and pristine heavyweight cuffs.',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=600'
    ],
    category: 'knitwear',
    rating: 4.8,
    reviewsCount: 92,
    isBestseller: true,
    isNewArrival: false,
    sizes: ['M', 'L', 'XL'],
    stock: 25,
    glowColor: 'rgba(255, 255, 255, 0.1)'
  },
  {
    id: 'p3',
    name: 'Belgian Organic Raw Linen Shirt',
    price: 6499,
    originalPrice: 11999,
    description: 'Perfected relaxed-fit lightweight shirt produced from organic linen cultivated in Belgium. Double-washed for an incredibly soft hand feel, detailed with custom mother-of-pearl buttons and a beautifully tailored luxury resort collar.',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=600'
    ],
    category: 'linen',
    rating: 4.7,
    reviewsCount: 74,
    isBestseller: false,
    isNewArrival: true,
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 18,
    glowColor: 'rgba(212, 175, 55, 0.1)'
  },
  {
    id: 'p4',
    name: 'Tailored Wide-Leg Pleated Trousers',
    price: 9999,
    originalPrice: 17999,
    description: 'Expertly designed with smart deep-set double front pleats and structured side waist adjusters. Delivers an elegant fluid drape down the leg, side-slit satin-lined pocket bags, and a finished clean blind-hem.',
    images: [
      'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600'
    ],
    category: 'tailoring',
    rating: 4.9,
    reviewsCount: 110,
    isBestseller: true,
    isNewArrival: false,
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 8,
    glowColor: 'rgba(255, 255, 255, 0.08)'
  },
  {
    id: 'p5',
    name: 'Liquid Silk Satin Atelier Shirt',
    price: 11499,
    originalPrice: 22999,
    description: 'Constructed using heavy 22-momme liquid mulberry silk. Features unmatched shine fluidity, high-standing soft luxury collar, hidden premium placket, and custom hand-sewn details on modern high-fold French cuffs.',
    images: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=600'
    ],
    category: 'monochrome',
    rating: 4.9,
    reviewsCount: 63,
    isBestseller: false,
    isNewArrival: true,
    sizes: ['S', 'M', 'L'],
    stock: 5,
    glowColor: 'rgba(212, 175, 55, 0.2)'
  },
  {
    id: 'p6',
    name: 'Ecru Cashmere Cable-Knit Sweater',
    price: 18999,
    originalPrice: 32999,
    description: 'A classic elevated to couture standards. Styled with iconic organic cable patterns utilizing high-grade pure cashmere and fine merino blend threads. Breathable, visually dense, and incredibly soft.',
    images: [
      'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=600'
    ],
    category: 'knitwear',
    rating: 5.0,
    reviewsCount: 42,
    isBestseller: false,
    isNewArrival: true,
    sizes: ['M', 'L', 'XL'],
    stock: 14,
    glowColor: 'rgba(212, 175, 55, 0.15)'
  },
  {
    id: 'p7',
    name: 'Fine Mercerized Cotton Premium Tee',
    price: 3499,
    originalPrice: 5999,
    description: 'Double-mercerized organic cotton fibers make this essential tee remarkably soft, with a subtle high-end silken sheen that resists color fading. Finished with a dense, flat-lock rib neck trim.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=600'
    ],
    category: 'monochrome',
    rating: 4.6,
    reviewsCount: 210,
    isBestseller: true,
    isNewArrival: false,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 40,
    glowColor: 'rgba(255, 255, 255, 0.05)'
  },
  {
    id: 'p8',
    name: 'Modern Wool Duster Trench Coat',
    price: 24999,
    originalPrice: 44999,
    description: 'The pinnacle of structured outerwear. This classic double-breasted trench in rich espresso charcoal is tailored from a structured heavy wool-blend wool. Features storm flaps, deep slit pockets, and removable matching luxury belt.',
    images: [
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=600'
    ],
    category: 'tailoring',
    rating: 4.9,
    reviewsCount: 51,
    isBestseller: false,
    isNewArrival: true,
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 6,
    glowColor: 'rgba(212, 175, 55, 0.25)'
  }
];

export const REVIEWS = [
  {
    id: 'r1',
    user: 'Alexandra V.',
    rating: 5,
    date: '2026-05-12',
    text: 'Absolutely blown away by the fabric density of the Atelier Blazer. The drape is immaculate, resembling bespoke tailoring that would easily cost 5x more. Shipping was beautifully presented in a black linen preservation box.',
    item: 'Obsidian Oversized Atelier Blazer'
  },
  {
    id: 'r2',
    user: 'Marcus K.',
    rating: 5,
    date: '2026-05-20',
    text: 'The Structured Heavyweight Hoodie is worth every single rupee. Weighing it, the material density is insane, and the dropped shoulder holds shape beautifully. Perfect dark minimal vibes.',
    item: 'Structured Heavyweight Cotton Knit Hoodie'
  },
  {
    id: 'r3',
    user: 'Siddharth M.',
    rating: 5,
    date: '2026-05-15',
    text: 'Beautiful Belgian Raw Linen shirt. Truly premium linen that does not feel scratchy at all. Soft right out of the custom box, fits relaxed but looks highly structured. Highly recommended.',
    item: 'Belgian Organic Raw Linen Shirt'
  }
];

export const INSTAGRAM_POSTS = [
  {
    id: 'i1',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400',
    likes: '4.2k',
    link: '#',
    tag: '#DMMTextiles'
  },
  {
    id: 'i2',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=400',
    likes: '8.1k',
    link: '#',
    tag: '#DMMLuxe'
  },
  {
    id: 'i3',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=400',
    likes: '3.5k',
    link: '#',
    tag: '#ObsidianCollection'
  },
  {
    id: 'i4',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=400',
    likes: '5.9k',
    link: '#',
    tag: '#LinenEssence'
  },
  {
    id: 'i5',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=400',
    likes: '6.7k',
    link: '#',
    tag: '#TailoredObsidian'
  },
  {
    id: 'i6',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=400',
    likes: '11.2k',
    link: '#',
    tag: '#AtelierAtNight'
  }
];

export const TRUST_BADGES = [
  {
    title: 'ATELIER SHIPPING',
    description: 'Complimentary premium white-glove shipping on orders above ₹10,000.',
    icon: 'Navigation'
  },
  {
    title: 'COUTURE SIZING ASSIST',
    description: 'Personalized AI sizing matching or consultation on demand.',
    icon: 'Scissors'
  },
  {
    title: 'LUXURY SATISFACTION',
    description: '14-day premium return policy with handoff pickup.',
    icon: 'ShieldCheck'
  },
  {
    title: 'ORIGIN ASSURED',
    description: '100% traceably sourced Egyptian, Italian & Belgian raw textiles.',
    icon: 'Sparkles'
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'LUXE20',
    discountType: 'percentage',
    value: 20,
    minAmount: 10000,
    description: '20% off on premium purchases above ₹10,000.'
  },
  {
    code: 'DMMFIRST',
    discountType: 'fixed',
    value: 2000,
    minAmount: 5000,
    description: '₹2,000 flat discount on your premier purchase.'
  }
];
