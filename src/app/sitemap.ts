import { COLLECTION_POSTS } from "@/data/collection-posts";
import { COLLECTIONS, SITE } from "@/ui/landing";

import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/products`, changeFrequency: "daily", priority: 0.8 },
    ...COLLECTIONS.entries.map(({ collection }) => ({
      url: `${SITE.url}/collections/${collection}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...COLLECTION_POSTS.map(post => ({
      url: `${SITE.url}/collections/product/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
