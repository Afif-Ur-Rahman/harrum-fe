import type { CollectionCategory, CollectionSeason } from "@/types";

export interface CollectionGroup {
  label: string;
  collection: CollectionSeason;
  image: string;
  description: string;
  categories: CollectionCategory[];
}

export const COLLECTION_LABELS: Record<CollectionSeason, string> = {
  winter: "Winter",
  summer: "Summer",
  "all-seasons": "All Seasons",
  shawls: "Shawls",
  perfumes: "Perfumes",
  "body-sprays": "Body Spray",
  "prayer-caps": "Prayer Caps",
};

export const CATEGORY_LABELS: Record<CollectionCategory, string> = {
  cotton: "Cotton",
  wash_and_wear: "Wash & Wear",
  latha: "Latha",
  khaddar: "Khaddar",
  linen: "Linen",
  silk: "Silk",
  shawl: "Shawl",
  perfume: "Perfume",
  boski: "Boski",
  "body-spray": "Body Spray",
  "prayer-cap": "Prayer Cap",
};

export const getCategoryLabel = (category: string) =>
  CATEGORY_LABELS[category as CollectionCategory] ?? category;

const COLLECTION_ENTRIES: CollectionGroup[] = [
  {
    label: "Winter",
    collection: "winter",
    image: "/images/collections/test.jpg",
    description: "Warm-weather-proof cloth with a fuller hand for the colder months.",
    categories: ["khaddar", "wash_and_wear", "latha", "cotton"],
  },
  {
    label: "Summer",
    collection: "summer",
    image: "/images/collections/test.jpg",
    description: "Light, airy cloth that keeps you cool through the heat.",
    categories: ["cotton", "wash_and_wear", "linen", "latha"],
  },
  {
    label: "All Seasons",
    collection: "all-seasons",
    image: "/images/collections/test.jpg",
    description: "Fabrics that look and feel right whatever the weather.",
    categories: ["cotton", "wash_and_wear", "latha", "silk"],
  },
  {
    label: "Shawls",
    collection: "shawls",
    image: "/images/collections/test.jpg",
    description: "Warm, elegant shawls to finish your winter look.",
    categories: ["shawl"],
  },
  {
    label: "Perfumes",
    collection: "perfumes",
    image: "/images/collections/perfumes.jpeg",
    description: "Signature fragrances with a lasting presence for every occasion.",
    categories: ["perfume"],
  },
  {
    label: "Body Spray",
    collection: "body-sprays",
    image: "/images/collections/body-sprays.jpeg",
    description: "Fresh, light body sprays for everyday confidence.",
    categories: ["body-spray"],
  },
  {
    label: "Prayer Caps",
    collection: "prayer-caps",
    image: "/images/collections/prayer-caps.jpeg",
    description: "Elegant prayer caps for a modest and stylish look.",
    categories: ["prayer-cap"],
  },
];

export const COLLECTIONS = {
  heading: "Our Collections",
  tagline: "Find the Fabric That Fits You",
  description:
    "Browse our range of unstitched fabrics, shawls, perfumes and body sprays. Pick a collection to explore.",
  entries: COLLECTION_ENTRIES,
};

export const getCollectionGroupHref = (group: CollectionGroup) =>
  `/collections/${group.collection}`;

export const getCollectionCategoryHref = (
  collection: CollectionSeason,
  category: CollectionCategory,
) => `/collections/${collection}?category=${category}`;

/* ───────────── Header / mobile menu ───────────── */

export interface CollectionMenuLeaf {
  label: string;
  href: string;
}

export interface CollectionMenuGroup extends CollectionMenuLeaf {
  items: CollectionMenuLeaf[];
}

export type CollectionMenuItem = CollectionMenuLeaf | CollectionMenuGroup;

export const isMenuGroup = (item: CollectionMenuItem): item is CollectionMenuGroup =>
  "items" in item;

export const COLLECTION_MENU: CollectionMenuItem[] = COLLECTION_ENTRIES.map(group => {
  const href = getCollectionGroupHref(group);

  if (group.categories.length <= 1) {
    return { label: group.label, href };
  }

  return {
    label: group.label,
    href,
    items: [
      ...group.categories.map(category => ({
        label: CATEGORY_LABELS[category],
        href: getCollectionCategoryHref(group.collection, category),
      })),
    ],
  };
});
