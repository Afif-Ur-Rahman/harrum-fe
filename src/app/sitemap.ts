import { getPublicProducts } from "@/api/public/products";
import { COLLECTIONS } from "@/ui/landing";
import { absoluteUrl } from "@/utils";

import type { MetadataRoute } from "next";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getPublicProducts().catch(() => []);

  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    ...COLLECTIONS.entries.map(({ collection }) => ({
      url: absoluteUrl(`/collections/${collection}`),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...products.map(product => ({
      url: absoluteUrl(`/collections/product/${product.slug}`),
      lastModified: product.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
