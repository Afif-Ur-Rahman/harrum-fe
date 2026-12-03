import { About, Collections, Contact, Faq, Hero } from "@/ui/landing";
import { FAQ, SITE } from "@/ui/landing/constants";
import { CONTACT_INFO, CONTACT_LINKS } from "@/utils/print/shared/constants";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  keywords: [...SITE.keywords],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    url: "/",
    siteName: SITE.name,
    type: "website",
    locale: "en_PK",
    images: [{ url: "/app-logo.png", alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.description,
    images: ["/app-logo.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: "en",
    },
    {
      "@type": "ClothingStore",
      "@id": `${SITE.url}/#store`,
      name: SITE.name,
      url: SITE.url,
      image: `${SITE.url}/app-logo.png`,
      description: SITE.description,
      telephone: CONTACT_LINKS.phone.replace("tel:", ""),
      email: CONTACT_INFO.gmail,
      sameAs: [CONTACT_LINKS.facebook],
      address: { "@type": "PostalAddress", addressCountry: "PK" },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: FAQ.items.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function LandingPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Collections />
      <About />
      <Faq />
      <Contact />
    </main>
  );
}
