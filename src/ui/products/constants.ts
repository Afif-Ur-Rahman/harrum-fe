import { CATEGORY_LABELS, COLLECTION_LABELS } from "@/data/collection-posts";
import type { CollectionCategory, CollectionSeason, ProductPriceType } from "@/types";

export const COLLECTION_SEASONS = [
  "winter",
  "summer",
  "all-seasons",
  "shawls",
  "perfumes",
  "body-sprays",
] as const satisfies readonly CollectionSeason[];

export const PRODUCTS_FETCH_LIMIT = 500;

export const COLLECTION_OPTIONS = (Object.keys(COLLECTION_LABELS) as CollectionSeason[]).map(
  value => ({ label: COLLECTION_LABELS[value], value }),
);

export const CATEGORY_OPTIONS = (Object.keys(CATEGORY_LABELS) as CollectionCategory[]).map(
  value => ({ label: CATEGORY_LABELS[value], value }),
);

export const PRICE_TYPE_OPTIONS: { label: string; value: ProductPriceType }[] = [
  { label: "Sale price", value: "sale" },
  { label: "Wholesale price", value: "wholesale" },
  { label: "Purchase price", value: "purchase" },
  { label: "Custom price", value: "custom" },
];
