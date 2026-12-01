import { Hero } from "@/ui/landing";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Harrum Cloth House – Unstitched Fabrics, Perfumes & Body Sprays",
  description:
    "Shop premium unstitched cotton, wash & wear, latha and boski fabrics, plus perfumes and body sprays at Harrum Cloth House.",
  openGraph: {
    title: "Harrum Cloth House",
    description: "Premium unstitched fabrics, perfumes and body sprays.",
    type: "website",
    images: ["/app-logo.png"],
  },
};

export default function LandingPage() {
  return (
    <main>
      <Hero />
    </main>
  );
}
