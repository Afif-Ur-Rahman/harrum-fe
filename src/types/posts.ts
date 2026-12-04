export type CollectionSeason = "winter" | "summer" | "all-seasons";

export type CollectionCategory =
  "cotton" | "wash-and-wear" | "latha" | "khaddar" | "linen" | "silk";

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
