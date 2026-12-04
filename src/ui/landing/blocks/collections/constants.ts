export type CollectionSeason = "winter" | "summer" | "all";

export interface CollectionItem {
  slug: string;
  label: string;
  title: string;
  stockType: string;
  season?: CollectionSeason;
  image: string;
  description: string;
}

export interface CollectionGroup {
  label: string;
  image: string;
  description: string;
  items: CollectionItem[];
}

export type CollectionEntry = CollectionItem | CollectionGroup;

export const isCollectionGroup = (entry: CollectionEntry): entry is CollectionGroup =>
  "items" in entry;

const COLLECTION_QUERY_MAP: Record<string, string> = {
  winter: "winter",
  summer: "summer",
  all: "all-seasons",
};

const CATEGORY_QUERY_MAP: Record<string, string> = {
  cotton: "cotton",
  wash_and_wear: "wash-and-wear",
  latha: "latha",
  boski: "silk",
};

export const getCollectionHref = (slug: string) => {
  const collection = COLLECTIONS.items.find(item => item.slug === slug);

  if (!collection?.season || !collection.stockType) {
    return "/collections";
  }

  const collectionQuery = COLLECTION_QUERY_MAP[collection.season];
  const categoryQuery = CATEGORY_QUERY_MAP[collection.stockType];

  if (!collectionQuery || !categoryQuery) {
    return "/collections";
  }

  return `/collections?collection=${collectionQuery}&category=${categoryQuery}`;
};

const COLLECTION_ENTRIES: CollectionEntry[] = [
  {
    label: "Winter",
    image: "/images/collections/test.jpg",
    description: "Warm-weather-proof cloth with a fuller hand for the colder months.",
    items: [
      {
        slug: "winter-cotton",
        label: "Cotton",
        title: "Winter Cotton",
        stockType: "cotton",
        season: "winter",
        image: "/images/collections/test.jpg",
        description: "Soft, breathable cotton with a heavier hand for the colder months.",
      },
      {
        slug: "winter-wash-and-wear",
        label: "Wash & Wear",
        title: "Winter Wash & Wear",
        stockType: "wash_and_wear",
        season: "winter",
        image: "/images/collections/test.jpg",
        description: "Crisp, low-maintenance fabric that holds its finish all winter.",
      },
    ],
  },
  {
    label: "Summer",
    image: "/images/collections/test.jpg",
    description: "Light, airy cloth that keeps you cool through the heat.",
    items: [
      {
        slug: "summer-cotton",
        label: "Cotton",
        title: "Summer Cotton",
        stockType: "cotton",
        season: "summer",
        image: "/images/collections/test.jpg",
        description: "Light, airy cotton that keeps you cool through the heat.",
      },
      {
        slug: "summer-wash-and-wear",
        label: "Wash & Wear",
        title: "Summer Wash & Wear",
        stockType: "wash_and_wear",
        season: "summer",
        image: "/images/collections/test.jpg",
        description: "Lightweight wash & wear that stays fresh and crease-resistant.",
      },
    ],
  },
  {
    label: "All Seasons",
    image: "/images/collections/test.jpg",
    description: "Fabrics that look and feel right whatever the weather.",
    items: [
      {
        slug: "all-seasons-latha",
        label: "Latha",
        title: "Latha",
        stockType: "latha",
        season: "all",
        image: "/images/collections/test.jpg",
        description: "Light, smooth and cool, a favorite with a clean fall.",
      },
      {
        slug: "all-seasons-boski",
        label: "Boski",
        title: "Boski",
        stockType: "boski",
        season: "all",
        image: "/images/collections/test.jpg",
        description: "Rich, silky texture with a graceful shine for special occasions.",
      },
    ],
  },
  {
    slug: "shawls",
    label: "Shawls",
    title: "Shawls",
    stockType: "shawl",
    image: "/images/collections/test.jpg",
    description: "Warm, elegant shawls to finish your winter look.",
  },
  {
    slug: "perfumes",
    label: "Perfumes",
    title: "Perfumes",
    stockType: "perfume",
    image: "/images/collections/test.jpg",
    description: "Signature fragrances with a lasting presence for every occasion.",
  },
  {
    slug: "body-sprays",
    label: "Body Spray",
    title: "Body Spray",
    stockType: "body_spray",
    image: "/images/collections/test.jpg",
    description: "Fresh, light body sprays for everyday confidence.",
  },
];

export const COLLECTIONS = {
  heading: "Our Collections",
  tagline: "Find the Fabric That Fits You",
  description:
    "Browse our range of unstitched fabrics, shawls, perfumes and body sprays. Pick a collection to explore.",
  entries: COLLECTION_ENTRIES,
  items: COLLECTION_ENTRIES.flatMap(entry => (isCollectionGroup(entry) ? entry.items : [entry])),
};

export type Collection = CollectionItem;

export interface CollectionMenuLeaf {
  label: string;
  slug: string;
}

export interface CollectionMenuGroup {
  label: string;
  items: CollectionMenuLeaf[];
}

export type CollectionMenuItem = CollectionMenuLeaf | CollectionMenuGroup;

export const isMenuGroup = (item: CollectionMenuItem): item is CollectionMenuGroup =>
  "items" in item;

export const COLLECTION_MENU: CollectionMenuItem[] = COLLECTION_ENTRIES.map(entry =>
  isCollectionGroup(entry)
    ? {
        label: entry.label,
        items: entry.items.map(({ label, slug }) => ({ label, slug })),
      }
    : { label: entry.label, slug: entry.slug },
);
