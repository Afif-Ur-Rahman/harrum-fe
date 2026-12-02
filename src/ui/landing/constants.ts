import { Scissors, ShieldCheck, Shirt, SprayCan } from "lucide-react";

import { APP_URL } from "@/constants";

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
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Collections", href: "/#collections" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export const SHOP_LINK = { label: "Shop Now", href: "/products" } as const;

export const HERO = {
  image: "/app-logo.png",
  video: "/videos/hero.mp4",
  title: "Fabric Worth Wearing, Cut Exactly to You",
  description:
    "Premium cotton, wash & wear, latha and boski, plus signature perfumes and body sprays, chosen for the way you dress.",
  primaryCta: { label: "Shop Now", href: "/products" },
  secondaryCta: { label: "Explore Collections", href: "/#collections" },
} as const;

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
