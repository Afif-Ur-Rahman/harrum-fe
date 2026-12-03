import { SITE } from "@/ui/landing/constants";

import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/products", "/collections"],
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
        ],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
