import { Facebook, Mail, MessageCircle, Phone } from "lucide-react";

import { APP_URL } from "@/constants";
import { CONTACT_LINKS } from "@/utils/print/shared/constants";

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

export const SHOP_LINK = { label: "Shop Now", href: "/#collections" } as const;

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
    { icon: MessageCircle, label: "WhatsApp", href: CONTACT_LINKS.whatsapp },
    { icon: Facebook, label: "Facebook", href: CONTACT_LINKS.facebook },
    { icon: Mail, label: "Email", href: CONTACT_LINKS.gmail },
    { icon: Phone, label: "Call", href: CONTACT_LINKS.phone },
  ],
  copyright: {
    name: SITE.name,
    message: "All rights reserved.",
  },
} as const;
