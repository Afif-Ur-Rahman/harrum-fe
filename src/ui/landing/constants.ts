import {
  Scissors,
  ShieldCheck,
  Shirt,
  SprayCan,
  Clock,
  Facebook,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import { APP_URL } from "@/constants";
import { CONTACT_INFO, CONTACT_LINKS } from "@/utils/print/shared/constants";

export const SITE = {
  name: "Harrum Cloth House",
  url: APP_URL,
  title: "Harrum Cloth House | Unstitched Cotton, Wash & Wear, Latha, Boski Fabrics & Perfumes",
  description:
    "Harrum Cloth House sells premium unstitched cotton, wash & wear, latha, boski and shawl fabrics, plus perfumes and body sprays. Quality cloth, cut to your measure, at honest prices.",
  keywords: [
    "unstitched fabric",
    "cotton fabric Pakistan",
    "wash and wear fabric",
    "latha fabric",
    "boski fabric",
    "men's unstitched suits",
    "shawls",
    "perfumes",
    "body sprays",
    "Harrum Cloth House",
    "harrum fabrics",
    "summer",
    "winter",
    "all seasons",
    "clothing",
    "fashion",
    "premium fabrics",
    "quality fabrics",
    "custom cutting",
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Collections", href: "/#collections" },
  { label: "About", href: "/#about" },
  { label: "FAQs", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
] as const;

export const SHOP_LINK = { label: "Shop Now", href: "/products" } as const;

export const HERO = {
  image: "/app-logo.png",
  video: "/videos/hero.mp4",
  title: "Fabric Worth Wearing, Cut Exactly to You",
  description:
    "Premium cotton, wash & wear, latha and boski, plus signature perfumes and body sprays, chosen for the way you dress.",
  primaryCta: { label: "Shop Now", href: "/" },
  secondaryCta: { label: "Explore Collections", href: "/#collections" },
} as const;

export type CollectionSeason = "winter" | "summer" | "all";

export interface CollectionItem {
  slug: string;
  label: string;
  title: string;
  stockType: string;
  season?: CollectionSeason;
  image: string;
  description: string;
}

export interface CollectionGroup {
  label: string;
  image: string;
  description: string;
  items: CollectionItem[];
}

export type CollectionEntry = CollectionItem | CollectionGroup;

export const isCollectionGroup = (entry: CollectionEntry): entry is CollectionGroup =>
  "items" in entry;

export const getCollectionHref = (slug: string) => `/collections/${slug}`;

const COLLECTION_ENTRIES: CollectionEntry[] = [
  {
    label: "Winter",
    image: "/images/collections/test.jpg",
    description: "Warm-weather-proof cloth with a fuller hand for the colder months.",
    items: [
      {
        slug: "winter-cotton",
        label: "Cotton",
        title: "Winter Cotton",
        stockType: "cotton",
        season: "winter",
        image: "/images/collections/test.jpg",
        description: "Soft, breathable cotton with a heavier hand for the colder months.",
      },
      {
        slug: "winter-wash-and-wear",
        label: "Wash & Wear",
        title: "Winter Wash & Wear",
        stockType: "wash_and_wear",
        season: "winter",
        image: "/images/collections/test.jpg",
        description: "Crisp, low-maintenance fabric that holds its finish all winter.",
      },
    ],
  },
  {
    label: "Summer",
    image: "/images/collections/test.jpg",
    description: "Light, airy cloth that keeps you cool through the heat.",
    items: [
      {
        slug: "summer-cotton",
        label: "Cotton",
        title: "Summer Cotton",
        stockType: "cotton",
        season: "summer",
        image: "/images/collections/test.jpg",
        description: "Light, airy cotton that keeps you cool through the heat.",
      },
      {
        slug: "summer-wash-and-wear",
        label: "Wash & Wear",
        title: "Summer Wash & Wear",
        stockType: "wash_and_wear",
        season: "summer",
        image: "/images/collections/test.jpg",
        description: "Lightweight wash & wear that stays fresh and crease-resistant.",
      },
    ],
  },
  {
    label: "All Seasons",
    image: "/images/collections/test.jpg",
    description: "Fabrics that look and feel right whatever the weather.",
    items: [
      {
        slug: "all-seasons-latha",
        label: "Latha",
        title: "Latha",
        stockType: "latha",
        season: "all",
        image: "/images/collections/test.jpg",
        description: "Light, smooth and cool, a favorite with a clean fall.",
      },
      {
        slug: "all-seasons-boski",
        label: "Boski",
        title: "Boski",
        stockType: "boski",
        season: "all",
        image: "/images/collections/test.jpg",
        description: "Rich, silky texture with a graceful shine for special occasions.",
      },
    ],
  },
  {
    slug: "shawls",
    label: "Shawls",
    title: "Shawls",
    stockType: "shawl",
    image: "/images/collections/test.jpg",
    description: "Warm, elegant shawls to finish your winter look.",
  },
  {
    slug: "perfumes",
    label: "Perfumes",
    title: "Perfumes",
    stockType: "perfume",
    image: "/images/collections/test.jpg",
    description: "Signature fragrances with a lasting presence for every occasion.",
  },
  {
    slug: "body-sprays",
    label: "Body Spray",
    title: "Body Spray",
    stockType: "body_spray",
    image: "/images/collections/test.jpg",
    description: "Fresh, light body sprays for everyday confidence.",
  },
];

/* Menu shape consumed by the header (derived, do not edit) */
export interface CollectionMenuLeaf {
  label: string;
  slug: string;
}

export interface CollectionMenuGroup {
  label: string;
  items: CollectionMenuLeaf[];
}

export type CollectionMenuItem = CollectionMenuLeaf | CollectionMenuGroup;

export const isMenuGroup = (item: CollectionMenuItem): item is CollectionMenuGroup =>
  "items" in item;

export const COLLECTION_MENU: CollectionMenuItem[] = COLLECTION_ENTRIES.map(entry =>
  isCollectionGroup(entry)
    ? {
        label: entry.label,
        items: entry.items.map(({ label, slug }) => ({ label, slug })),
      }
    : { label: entry.label, slug: entry.slug },
);

export const COLLECTIONS = {
  heading: "Our Collections",
  tagline: "Find the Fabric That Fits You",
  description:
    "Browse our range of unstitched fabrics, shawls, perfumes and body sprays. Pick a collection to explore.",
  entries: COLLECTION_ENTRIES,
  items: COLLECTION_ENTRIES.flatMap(entry => (isCollectionGroup(entry) ? entry.items : [entry])),
};

export type Collection = CollectionItem;

export const ABOUT = {
  heading: "About Us",
  tagline: "A Cloth House Built on Quality and Trust",
  paragraphs: [
    "Harrum Cloth House is your one stop for premium unstitched fabrics in Pakistan. From everyday cotton to wash & wear, latha and boski, every roll is chosen for feel, finish and durability.",
    "Alongside our fabric range and shawls, we carry signature perfumes and body sprays so you can complete your look in one visit, with cloth cut exactly to your measure and sold at honest prices.",
  ],
  fabrics: ["Cotton", "Wash & Wear", "Latha", "Boski", "Shawls", "Perfumes", "Body Sprays"],
  highlights: [
    {
      icon: Shirt,
      title: "Premium Fabrics",
      description:
        "Carefully selected cotton, wash & wear, latha and boski in a wide range of colors.",
    },
    {
      icon: Scissors,
      title: "Cut to Your Need",
      description: "Buy exactly the length you need, measured and cut with care.",
    },
    {
      icon: SprayCan,
      title: "Perfumes & Sprays",
      description: "Signature fragrances and body sprays to match every occasion.",
    },
    {
      icon: ShieldCheck,
      title: "Honest Service",
      description: "Clear invoices, fair claims and a team that stands behind what it sells.",
    },
  ],
} as const;

export const FAQ = {
  heading: "Frequently Asked Questions",
  tagline: "Everything You Need to Know Before You Buy",
  description:
    "Quick answers about our fabrics, cutting, invoices, claims and fragrances. Can't find what you need? Message us and we'll help.",
  items: [
    {
      question: "What types of fabric do you sell?",
      answer:
        "We stock unstitched cotton, wash & wear, latha, boski and shawls in a wide range of colors. We also carry signature perfumes and body sprays.",
    },
    {
      question: "Can I buy a custom length of cloth?",
      answer:
        "Yes. You can buy exactly the length you need. We measure and cut it with care, so you only pay for what you use.",
    },
    {
      question: "How do I check if a fabric or color is available?",
      answer:
        "Send us a message on WhatsApp or call the shop. Share the fabric type and color you want and we'll confirm availability and pricing.",
    },
    {
      question: "Should I shrink the fabric before stitching?",
      answer:
        "Always. Shrink the cloth before stitching for the best fit and finish. Please note that shrunk suits cannot be returned or exchanged.",
    },
    {
      question: "What is your return and exchange policy?",
      answer:
        "Returns, changes and claims are only accepted with the original invoice. Without an invoice there is no return, exchange or claim. Cloth that has already been cut cannot be returned or exchanged.",
    },
    {
      question: "What can I make a claim for?",
      answer:
        "Claims are accepted only for faded color or lint. Claims must be made within six months of purchase, and no claim is accepted below Rs. 2000.",
    },
    {
      question: "Do you sell perfumes and body sprays too?",
      answer:
        "Yes. We have a range of perfumes and body sprays, so you can complete your look in one visit.",
    },
    {
      question: "How can I place an order or contact the shop?",
      answer:
        "The quickest way is WhatsApp or a phone call. You can also email us or visit the store to feel the fabric and compare colors in person.",
    },
  ],
} as const;

export const CONTACT = {
  heading: "Contact Us",
  tagline: "Let’s Find Your Perfect Fabric",
  description:
    "Ask about available unstitched fabrics, colors, pricing, shawls, perfumes or custom cutting. Our team is ready to help you choose the right cloth for your next outfit.",
  quickActions: [
    {
      icon: MessageCircle,
      title: "WhatsApp Us",
      description: "Send fabric photos, ask for availability or get quick pricing.",
      href: CONTACT_LINKS.whatsapp,
      label: "Chat on WhatsApp",
    },
    {
      icon: Phone,
      title: "Call the Shop",
      description: "Speak directly with our team for orders, measurements and fabric advice.",
      href: CONTACT_LINKS.phone,
      label: "Call Now",
    },
    {
      icon: Mail,
      title: "Email Us",
      description: "Share your requirements, bulk inquiries or feedback by email.",
      href: CONTACT_LINKS.gmail,
      label: "Send Email",
    },
    {
      icon: Facebook,
      title: "Facebook",
      description: "See new arrivals, fabric collections and updates from Harrum Fabrics.",
      href: CONTACT_LINKS.facebook,
      label: "Visit Facebook",
    },
  ],
  services: [
    {
      icon: Shirt,
      title: "Unstitched Fabrics",
      description: "Cotton, wash & wear, latha, boski and shawls in a wide color range.",
    },
    {
      icon: Scissors,
      title: "Custom Cutting",
      description: "Buy the exact length you need, measured and cut with care.",
    },
    {
      icon: Clock,
      title: "Quick Support",
      description: "Get assistance with product selection, orders and delivery inquiries.",
    },
  ],
  store: {
    title: "Visit Us",
    description:
      "Visit us to feel the fabric quality, compare colors and get cloth cut exactly to your required length.",
    phone: CONTACT_INFO.phone,
    email: CONTACT_INFO.gmail,
    facebook: CONTACT_INFO.facebook,
  },
} as const;

export const FOOTER = {
  description:
    "Premium unstitched cotton, wash & wear, latha, boski and shawl fabrics, plus perfumes and body sprays. Quality cloth, cut to your measure, at honest prices.",
  quickLinks: [
    { label: "Home", href: "/#home" },
    { label: "Collections", href: "/#collections" },
    { label: "About Us", href: "/#about" },
    { label: "FAQs", href: "/#faq" },
    { label: "Contact Us", href: "/#contact" },
  ],
  products: ["Cotton", "Wash & Wear", "Latha", "Boski", "Shawls", "Perfumes", "Body Sprays"],
  socialLinks: [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      href: CONTACT_LINKS.whatsapp,
    },
    {
      icon: Facebook,
      label: "Facebook",
      href: CONTACT_LINKS.facebook,
    },
    {
      icon: Mail,
      label: "Email",
      href: CONTACT_LINKS.gmail,
    },
    {
      icon: Phone,
      label: "Call",
      href: CONTACT_LINKS.phone,
    },
  ],
  copyright: {
    name: SITE.name,
    message: "All rights reserved.",
  },
} as const;
