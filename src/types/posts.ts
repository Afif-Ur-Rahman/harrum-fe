export type CollectionSeason =
  "winter" | "summer" | "all-seasons" | "shawls" | "perfumes" | "body-sprays" | "prayer-caps";

export type CollectionCategory =
  | "cotton"
  | "wash_and_wear"
  | "latha"
  | "khaddar"
  | "linen"
  | "silk"
  | "boski"
  | "shawl"
  | "perfume"
  | "prayer-cap"
  | "body-spray";

export interface PostVariant {
  stockVariantId: string;
  media: string[];
  color?: string;
  size?: string;
}

export interface CollectionPost {
  _id: string;
  slug: string;
  title: string;
  description: string;
  stockId: string;
  price: number;
  collection: CollectionSeason;
  category: CollectionCategory;
  extraCutting: boolean;
  careInstructions: string[];
  variants: PostVariant[];
  createdAt: string;
  updatedAt: string;
}

export interface CollectionPostFilters {
  collection?: string;
  category?: string;
}

export interface CollectionPostResponse {
  message: string;
  data: CollectionPost[];
}

export interface CollectionPostsParams {
  category?: string;
}

export interface CollectionPostsData {
  collection: { slug: string; label: string };
  categories: CollectionCategory[];
  posts: CollectionPost[];
}

export interface CollectionPostsResponse {
  message: string;
  data: CollectionPostsData;
}

export interface ResponseForCollectionPosts {
  state: boolean;
  data?: CollectionPostsResponse;
  error?: string;
}
