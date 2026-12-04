import type {
  CollectionCategory,
  CollectionPost,
  CollectionPostFilters,
  CollectionSeason,
} from "@/types";

const DEFAULT_CARE_INSTRUCTIONS = [
  "Machine wash cold with similar colors",
  "Do not bleach",
  "Iron on medium heat",
  "Dry in shade",
];

const SILK_CARE_INSTRUCTIONS = [
  "Dry clean recommended",
  "Do not wring or twist",
  "Iron on low heat",
  "Store in a cool, dry place",
];

const createVariants = (postId: string, colors: string[]): CollectionPost["variants"] =>
  colors.map((color, index) => ({
    stockVariantId: `${postId}-variant-${index + 1}`,
    media: [
      `https://placehold.co/800x1000/1e293b/94a3b8?text=${encodeURIComponent(`${color} - Front`)}`,
      `https://placehold.co/800x1000/0f172a/cbd5e1?text=${encodeURIComponent(`${color} - Detail`)}`,
    ],
    color,
    size: "Unstitched",
  }));

export const COLLECTION_POSTS: CollectionPost[] = [
  {
    _id: "post-winter-1",
    slug: "winter-khaddar-kurta",
    title: "Winter Khaddar Kurta",
    description:
      "A warm, breathable khaddar kurta designed for everyday winter wear with a clean traditional silhouette.",
    stockId: "stock-winter-1",
    price: 3450,
    collection: "winter",
    category: "khaddar",
    extraCutting: true,
    careInstructions: DEFAULT_CARE_INSTRUCTIONS,
    variants: createVariants("post-winter-1", ["Charcoal", "Maroon", "Olive"]),
    createdAt: "2026-12-01T10:00:00.000Z",
    updatedAt: "2026-12-01T10:00:00.000Z",
  },
  {
    _id: "post-winter-2",
    slug: "premium-wash-and-wear-shalwar-kameez",
    title: "Premium Wash & Wear Shalwar Kameez",
    description:
      "Soft wash & wear fabric with a refined finish, suitable for both casual and semi-formal winter occasions.",
    stockId: "stock-winter-2",
    price: 4950,
    collection: "winter",
    category: "wash-and-wear",
    extraCutting: false,
    careInstructions: DEFAULT_CARE_INSTRUCTIONS,
    variants: createVariants("post-winter-2", ["Navy", "Coffee", "Grey"]),
    createdAt: "2026-12-01T10:05:00.000Z",
    updatedAt: "2026-12-01T10:05:00.000Z",
  },
  {
    _id: "post-winter-3",
    slug: "classic-latha-suit",
    title: "Classic Latha Suit",
    description:
      "Traditional latha fabric with a comfortable drape and timeless winter-ready color options.",
    stockId: "stock-winter-3",
    price: 4200,
    collection: "winter",
    category: "latha",
    extraCutting: true,
    careInstructions: DEFAULT_CARE_INSTRUCTIONS,
    variants: createVariants("post-winter-3", ["Beige", "Dark Green"]),
    createdAt: "2026-12-01T10:10:00.000Z",
    updatedAt: "2026-12-01T10:10:00.000Z",
  },
  {
    _id: "post-winter-4",
    slug: "cotton-winter-kurta",
    title: "Cotton Winter Kurta",
    description:
      "A versatile cotton kurta with a minimal design, ideal for layering during colder days.",
    stockId: "stock-winter-4",
    price: 2850,
    collection: "winter",
    category: "cotton",
    extraCutting: false,
    careInstructions: DEFAULT_CARE_INSTRUCTIONS,
    variants: createVariants("post-winter-4", ["White", "Black", "Steel Blue"]),
    createdAt: "2026-12-01T10:15:00.000Z",
    updatedAt: "2026-12-01T10:15:00.000Z",
  },
  {
    _id: "post-summer-1",
    slug: "breathable-cotton-kurta",
    title: "Breathable Cotton Kurta",
    description:
      "Lightweight cotton kurta made for hot summer days, with a relaxed fit and easy-care fabric.",
    stockId: "stock-summer-1",
    price: 2650,
    collection: "summer",
    category: "cotton",
    extraCutting: false,
    careInstructions: DEFAULT_CARE_INSTRUCTIONS,
    variants: createVariants("post-summer-1", ["Sky Blue", "Mint", "Off White"]),
    createdAt: "2026-12-01T11:00:00.000Z",
    updatedAt: "2026-12-01T11:00:00.000Z",
  },
  {
    _id: "post-summer-2",
    slug: "summer-wash-and-wear-suit",
    title: "Summer Wash & Wear Suit",
    description:
      "Crisp wash & wear shalwar kameez with a smooth finish, designed for comfortable all-day summer wear.",
    stockId: "stock-summer-2",
    price: 4250,
    collection: "summer",
    category: "wash-and-wear",
    extraCutting: true,
    careInstructions: DEFAULT_CARE_INSTRUCTIONS,
    variants: createVariants("post-summer-2", ["Ivory", "Light Grey", "Pastel Blue"]),
    createdAt: "2026-12-01T11:05:00.000Z",
    updatedAt: "2026-12-01T11:05:00.000Z",
  },
  {
    _id: "post-summer-3",
    slug: "linen-summer-kurta",
    title: "Linen Summer Kurta",
    description: "Premium linen kurta with a breathable texture and understated summer palette.",
    stockId: "stock-summer-3",
    price: 5150,
    collection: "summer",
    category: "linen",
    extraCutting: false,
    careInstructions: DEFAULT_CARE_INSTRUCTIONS,
    variants: createVariants("post-summer-3", ["Sand", "Sea Green"]),
    createdAt: "2026-12-01T11:10:00.000Z",
    updatedAt: "2026-12-01T11:10:00.000Z",
  },
  {
    _id: "post-summer-4",
    slug: "latha-casual-suit",
    title: "Latha Casual Suit",
    description: "A simple latha suit with a soft feel and practical summer-friendly styling.",
    stockId: "stock-summer-4",
    price: 3350,
    collection: "summer",
    category: "latha",
    extraCutting: true,
    careInstructions: DEFAULT_CARE_INSTRUCTIONS,
    variants: createVariants("post-summer-4", ["White", "Fawn", "Navy"]),
    createdAt: "2026-12-01T11:15:00.000Z",
    updatedAt: "2026-12-01T11:15:00.000Z",
  },
  {
    _id: "post-all-seasons-1",
    slug: "everyday-cotton-kurta",
    title: "Everyday Cotton Kurta",
    description:
      "A dependable cotton kurta for daily wear, designed to work across changing weather conditions.",
    stockId: "stock-all-seasons-1",
    price: 2950,
    collection: "all-seasons",
    category: "cotton",
    extraCutting: false,
    careInstructions: DEFAULT_CARE_INSTRUCTIONS,
    variants: createVariants("post-all-seasons-1", ["Black", "White", "Grey"]),
    createdAt: "2026-12-01T12:00:00.000Z",
    updatedAt: "2026-12-01T12:00:00.000Z",
  },
  {
    _id: "post-all-seasons-2",
    slug: "wash-and-wear-formal-suit",
    title: "Wash & Wear Formal Suit",
    description:
      "A polished wash & wear suit suitable for office wear, gatherings, and everyday formal occasions.",
    stockId: "stock-all-seasons-2",
    price: 4850,
    collection: "all-seasons",
    category: "wash-and-wear",
    extraCutting: true,
    careInstructions: DEFAULT_CARE_INSTRUCTIONS,
    variants: createVariants("post-all-seasons-2", ["Charcoal", "Navy", "Dark Brown"]),
    createdAt: "2026-12-01T12:05:00.000Z",
    updatedAt: "2026-12-01T12:05:00.000Z",
  },
  {
    _id: "post-all-seasons-3",
    slug: "latha-everyday-suit",
    title: "Latha Everyday Suit",
    description:
      "Classic latha fabric with a versatile cut, suitable for casual and semi-formal wear throughout the year.",
    stockId: "stock-all-seasons-3",
    price: 3850,
    collection: "all-seasons",
    category: "latha",
    extraCutting: true,
    careInstructions: DEFAULT_CARE_INSTRUCTIONS,
    variants: createVariants("post-all-seasons-3", ["Olive", "Maroon", "Beige"]),
    createdAt: "2026-12-01T12:10:00.000Z",
    updatedAt: "2026-12-01T12:10:00.000Z",
  },
  {
    _id: "post-all-seasons-4",
    slug: "silk-festive-kurta",
    title: "Silk Festive Kurta",
    description:
      "A subtle silk-blend kurta with an elevated finish, ideal for events and special occasions.",
    stockId: "stock-all-seasons-4",
    price: 6450,
    collection: "all-seasons",
    category: "silk",
    extraCutting: false,
    careInstructions: SILK_CARE_INSTRUCTIONS,
    variants: createVariants("post-all-seasons-4", ["Emerald", "Royal Blue"]),
    createdAt: "2026-12-01T12:15:00.000Z",
    updatedAt: "2026-12-01T12:15:00.000Z",
  },
];

export const getCollectionPosts = (collection: CollectionSeason) =>
  COLLECTION_POSTS.filter(post => post.collection === collection);

export const filterCollectionPosts = ({ collection, category }: CollectionPostFilters) =>
  COLLECTION_POSTS.filter(post => {
    const matchesCollection = !collection || post.collection === collection;

    const matchesCategory = !category || post.category === category;

    return matchesCollection && matchesCategory;
  });

export const getCollectionPostBySlug = (slug: string) =>
  COLLECTION_POSTS.find(post => post.slug === slug);

export const getAvailableCollections = (): CollectionSeason[] => {
  const collections = new Set(COLLECTION_POSTS.map(post => post.collection));

  return Array.from(collections);
};

export const getAvailableCategories = (collection?: CollectionSeason): CollectionCategory[] => {
  const categories = new Set(
    COLLECTION_POSTS.filter(post => !collection || post.collection === collection).map(
      post => post.category,
    ),
  );

  return Array.from(categories);
};

export const COLLECTION_LABELS: Record<CollectionSeason, string> = {
  winter: "Winter",
  summer: "Summer",
  "all-seasons": "All Seasons",
};

export const CATEGORY_LABELS: Record<CollectionCategory, string> = {
  cotton: "Cotton",
  "wash-and-wear": "Wash & Wear",
  latha: "Latha",
  khaddar: "Khaddar",
  linen: "Linen",
  silk: "Silk",
};
