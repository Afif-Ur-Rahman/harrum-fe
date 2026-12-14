import { SITE } from "@/ui/landing";

import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/collections"],
        disallow: [
          "/dashboard",
          "/orders",
          "/customers",
          "/vendors",
          "/stocks",
          "/expenses",
          "/employees",
          "/profile",
          "/auth",
          "/products",
          "/leads",
        ],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
