export interface CollectionItem {
  _id: string;
  label: string;
  title: string;
  stockType: string;
  type: string;
  image: string;
  description: string;
}

export interface CollectionGroup {
  label: string;
  collection: string;
  image: string;
  description: string;
  items: CollectionItem[];
}

const CATEGORY_QUERY_MAP: Record<string, string> = {
  cotton: "cotton",
  wash_and_wear: "wash-and-wear",
  latha: "latha",
  boski: "silk",
  shawl: "shawl",
  perfume: "perfume",
  body_spray: "body-spray",
};

export const getCollectionGroupHref = (group: CollectionGroup) =>
  `/collections/${group.collection}`;

export const getCollectionHref = (slug: string) => {
  const item = COLLECTIONS.items.find(entry => entry._id === slug);

  if (!item) {
    return "/collections";
  }

  const categoryQuery = CATEGORY_QUERY_MAP[item.stockType];

  return categoryQuery
    ? `/collections/${item.type}?category=${categoryQuery}`
    : `/collections/${item.type}`;
};

const COLLECTION_ENTRIES: CollectionGroup[] = [
  {
    label: "Winter",
    collection: "winter",
    image: "/images/collections/test.jpg",
    description: "Warm-weather-proof cloth with a fuller hand for the colder months.",
    items: [
      {
        _id: "winter-cotton",
        label: "Cotton",
        title: "Winter Cotton",
        stockType: "cotton",
        type: "winter",
        image: "/images/collections/test.jpg",
        description: "Soft, breathable cotton with a heavier hand for the colder months.",
      },
      {
        _id: "winter-wash-and-wear",
        label: "Wash & Wear",
        title: "Winter Wash & Wear",
        stockType: "wash_and_wear",
        type: "winter",
        image: "/images/collections/test.jpg",
        description: "Crisp, low-maintenance fabric that holds its finish all winter.",
      },
    ],
  },
  {
    label: "Summer",
    collection: "summer",
    image: "/images/collections/test.jpg",
    description: "Light, airy cloth that keeps you cool through the heat.",
    items: [
      {
        _id: "summer-cotton",
        label: "Cotton",
        title: "Summer Cotton",
        stockType: "cotton",
        type: "summer",
        image: "/images/collections/test.jpg",
        description: "Light, airy cotton that keeps you cool through the heat.",
      },
      {
        _id: "summer-wash-and-wear",
        label: "Wash & Wear",
        title: "Summer Wash & Wear",
        stockType: "wash_and_wear",
        type: "summer",
        image: "/images/collections/test.jpg",
        description: "Lightweight wash & wear that stays fresh and crease-resistant.",
      },
    ],
  },
  {
    label: "All Seasons",
    collection: "all-seasons",
    image: "/images/collections/test.jpg",
    description: "Fabrics that look and feel right whatever the weather.",
    items: [
      {
        _id: "all-seasons-latha",
        label: "Latha",
        title: "Latha",
        stockType: "latha",
        type: "all-seasons",
        image: "/images/collections/test.jpg",
        description: "Light, smooth and cool, a favorite with a clean fall.",
      },
      {
        _id: "all-seasons-boski",
        label: "Boski",
        title: "Boski",
        stockType: "boski",
        type: "all-seasons",
        image: "/images/collections/test.jpg",
        description: "Rich, silky texture with a graceful shine for special occasions.",
      },
    ],
  },
  {
    label: "Shawls",
    collection: "shawls",
    image: "/images/collections/test.jpg",
    description: "Warm, elegant shawls to finish your winter look.",
    items: [
      {
        _id: "shawls-wool",
        label: "Wool",
        title: "Wool Shawls",
        stockType: "shawl",
        type: "shawls",
        image: "/images/collections/test.jpg",
        description: "Warm, soft wool shawls built for the coldest days.",
      },
      {
        _id: "shawls-embroidered",
        label: "Embroidered",
        title: "Embroidered Shawls",
        stockType: "shawl",
        type: "shawls",
        image: "/images/collections/test.jpg",
        description: "Fine embroidered shawls for events and special occasions.",
      },
    ],
  },
  {
    label: "Perfumes",
    collection: "perfumes",
    image: "/images/collections/test.jpg",
    description: "Signature fragrances with a lasting presence for every occasion.",
    items: [
      {
        _id: "perfumes-men",
        label: "For Men",
        title: "Perfumes for Men",
        stockType: "perfume",
        type: "perfumes",
        image: "/images/collections/test.jpg",
        description: "Bold, long-lasting fragrances for men.",
      },
      {
        _id: "perfumes-women",
        label: "For Women",
        title: "Perfumes for Women",
        stockType: "perfume",
        type: "perfumes",
        image: "/images/collections/test.jpg",
        description: "Elegant, lasting fragrances for women.",
      },
    ],
  },
  {
    label: "Body Spray",
    collection: "body-sprays",
    image: "/images/collections/test.jpg",
    description: "Fresh, light body sprays for everyday confidence.",
    items: [
      {
        _id: "body-sprays-men",
        label: "For Men",
        title: "Body Spray for Men",
        stockType: "body_spray",
        type: "body-sprays",
        image: "/images/collections/test.jpg",
        description: "Fresh, energetic body sprays for men.",
      },
      {
        _id: "body-sprays-women",
        label: "For Women",
        title: "Body Spray for Women",
        stockType: "body_spray",
        type: "body-sprays",
        image: "/images/collections/test.jpg",
        description: "Light, fresh body sprays for women.",
      },
    ],
  },
];

export const COLLECTIONS = {
  heading: "Our Collections",
  tagline: "Find the Fabric That Fits You",
  description:
    "Browse our range of unstitched fabrics, shawls, perfumes and body sprays. Pick a collection to explore.",
  entries: COLLECTION_ENTRIES,
  items: COLLECTION_ENTRIES.flatMap(group => group.items),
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

export const COLLECTION_MENU: CollectionMenuItem[] = COLLECTION_ENTRIES.map(group => ({
  label: group.label,
  items: group.items.map(({ label, _id }) => ({ label, slug: _id })),
}));
