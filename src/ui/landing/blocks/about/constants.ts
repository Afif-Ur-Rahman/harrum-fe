import { Scissors, ShieldCheck, Shirt, SprayCan } from "lucide-react";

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
