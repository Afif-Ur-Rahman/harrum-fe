import { Clock, Facebook, Mail, MessageCircle, Phone, Scissors, Shirt } from "lucide-react";

import { CONTACT_INFO, CONTACT_LINKS } from "@/utils/print/shared/constants";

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
