export type IconKey =
  | 'badgeCheck'
  | 'calendarCheck'
  | 'clipboardList'
  | 'creditCard'
  | 'globe'
  | 'handshake'
  | 'heartHandshake'
  | 'landmark'
  | 'lockKeyhole'
  | 'mapPinned'
  | 'messageCircle'
  | 'messagesSquare'
  | 'packageCheck'
  | 'search'
  | 'shield'
  | 'shoppingBag'
  | 'star'
  | 'store'
  | 'trendingUp'
  | 'truck'
  | 'userRoundCheck'

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Why AfriClay', href: '#why-africlay' },
  { label: 'FAQ', href: '#faq' },
] as const

export const storeBadges = {
  google: {
    eyebrow: 'GET IT ON',
    title: 'Google Play',
    ariaLabel: 'Download AfriClay on Google Play',
  },
  apple: {
    eyebrow: 'Download on the',
    title: 'App Store',
    ariaLabel: 'Download AfriClay on the App Store',
  },
} as const

export const hero = {
  headline: ['Support Local.', 'Buy African.', 'Grow Africa.'],
  subhead:
    'From Nairobi to Lagos, Accra to Cape Town — AfriClay connects buyers, sellers, and service providers across the continent in one secure marketplace.',
  trustIndicators: [
    { label: 'Secure Payments', icon: 'shield' },
    { label: 'Verified Sellers', icon: 'badgeCheck' },
    { label: 'Pan-African Marketplace', icon: 'globe' },
  ],
} as const

export const whatIsAfriClay = {
  eyebrow: 'WHAT IS AFRICLAY',
  heading: 'One marketplace, built for the whole continent',
  paragraphs: [
    'AfriClay is a mobile marketplace where African buyers, sellers, and service providers meet in one place. From handmade crafts in Nairobi to tailored fashion in Lagos, every listing comes from a real, verified business.',
    "Whether you're shopping for authentic African goods, growing a small business, or offering a service, AfriClay gives you the tools — storefronts, secure payments, and direct chat — to do it safely and simply.",
  ],
} as const

export const howItWorks = {
  eyebrow: 'HOW AFRICLAY WORKS',
  heading: 'A secure path from discovery to delivery',
  steps: [
    {
      title: 'Discover',
      description:
        'Browse thousands of products and services from verified sellers across Africa.',
      icon: 'search',
    },
    {
      title: 'Connect',
      description:
        'Chat directly with sellers to ask questions or negotiate before you buy.',
      icon: 'messageCircle',
    },
    {
      title: 'Purchase',
      description:
        'Checkout securely with M-Pesa, card, or your AfriClay Wallet — funds stay protected until delivery.',
      icon: 'creditCard',
    },
    {
      title: 'Receive',
      description:
        'Track your delivery in real time, then rate your experience.',
      icon: 'truck',
    },
  ],
} as const

export const whyChoose = {
  eyebrow: 'WHY CHOOSE AFRICLAY',
  heading: 'Built for trust, reach, and everyday trade',
  features: [
    {
      title: 'Verified Sellers',
      description:
        'Every seller passes an identity check before they can list a single product.',
      icon: 'userRoundCheck',
    },
    {
      title: 'Escrow-Protected Payments',
      description:
        'Your money is held securely until your order is confirmed delivered.',
      icon: 'lockKeyhole',
    },
    {
      title: 'Pan-African Reach',
      description: 'Shop and sell across borders, all in one app.',
      icon: 'mapPinned',
    },
    {
      title: 'Built-in Chat',
      description:
        'Message sellers directly to ask questions or negotiate — no third-party apps needed.',
      icon: 'messagesSquare',
    },
    {
      title: 'Service Marketplace',
      description:
        'Book trusted local services, not just products — from home repairs to event photography.',
      icon: 'calendarCheck',
    },
    {
      title: 'Real Reviews, Real Trust',
      description: 'Every purchase is backed by ratings from real buyers.',
      icon: 'star',
    },
  ],
} as const

export const appPreview = {
  heading: 'See AfriClay in action',
  subtext: "A closer look at the app you'll download.",
  phones: [
    {
      title: 'Home',
      label: 'Featured makers',
      detail: 'Verified shops near you',
    },
    {
      title: 'Product',
      label: 'Handmade basket',
      detail: 'Secure checkout ready',
    },
    {
      title: 'Orders',
      label: 'Delivery tracking',
      detail: 'Escrow protected',
    },
  ],
} as const

export const impact = {
  eyebrow: 'WHY IT MATTERS',
  heading: 'Every order supports a real business',
  highlights: [
    {
      title: 'Supporting Local',
      description:
        'Every order puts money directly into an African-owned business.',
      icon: 'heartHandshake',
    },
    {
      title: 'Built for Africa',
      description:
        'Designed around how people actually pay, ship, and shop across the continent.',
      icon: 'landmark',
    },
    {
      title: 'Opportunity for Sellers',
      description:
        'A free, simple way for makers and service providers to reach new customers.',
      icon: 'store',
    },
    {
      title: 'Growing Together',
      description:
        'Expanding to new African markets as our community grows.',
      icon: 'trendingUp',
    },
  ],
} as const

export const testimonials = {
  eyebrow: 'TESTIMONIALS',
  heading: 'Built around real marketplace moments',
  items: [
    {
      role: 'Buyer',
      name: 'Amara O.',
      location: 'Lagos, Nigeria',
      quote:
        "I found handwoven baskets I couldn't get anywhere else, and my order arrived faster than I expected.",
      initials: 'AO',
    },
    {
      role: 'Seller',
      name: 'Kevin M.',
      location: 'Nairobi, Kenya',
      quote:
        'AfriClay helped me reach customers outside my neighborhood for the first time. My wallet gets credited the moment delivery is confirmed.',
      initials: 'KM',
    },
    {
      role: 'Service Provider',
      name: 'Fatima A.',
      location: 'Accra, Ghana',
      quote:
        "Buyers can chat with me before booking, so there's no confusion about what I offer.",
      initials: 'FA',
    },
  ],
} as const

export const faq = {
  eyebrow: 'FAQ',
  heading: 'Questions before you download',
  items: [
    {
      question: 'What is AfriClay?',
      answer:
        'AfriClay is a mobile marketplace connecting African buyers, sellers, and service providers in one secure app.',
    },
    {
      question: 'How do I become a seller?',
      answer:
        "Download the app, choose 'Sell,' and complete a quick identity verification. Once approved, you can start listing products immediately.",
    },
    {
      question: 'Is my payment secure?',
      answer:
        'Yes. Payments are held in escrow and only released to sellers once your delivery is confirmed, and we never store your raw card details.',
    },
    {
      question: 'Which countries are supported?',
      answer:
        'AfriClay is expanding across Africa, starting in Kenya, with more countries added over time.',
    },
    {
      question: 'Can I sell services?',
      answer:
        'Yes — AfriClay supports both physical products and bookable services, like home repairs, tutoring, and event photography.',
    },
    {
      question: 'Is there buyer protection?',
      answer:
        "Yes. If an order doesn't arrive or doesn't match its description, you can raise a dispute within 48 hours of delivery for a refund.",
    },
  ],
} as const

export const finalCta = {
  heading: 'Ready to Support African Businesses?',
  subtext:
    'Download AfriClay today and start shopping, selling, or offering your services — all in one app.',
  supportingText: 'Free to download. Free to sell.',
} as const

export const footer = {
  mission: 'AfriClay — Connecting Africa to the World.',
  quickLinksHeading: 'Quick Links',
  legalHeading: 'Legal',
  legalLinks: ['Privacy Policy', 'Terms of Service', 'Contact'],
  socialLinks: ['Instagram', 'Twitter/X', 'Facebook', 'LinkedIn'],
  copyright: '© 2026 AfriClay. All rights reserved.',
} as const
