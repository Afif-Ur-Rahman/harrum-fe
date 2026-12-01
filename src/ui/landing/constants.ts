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
