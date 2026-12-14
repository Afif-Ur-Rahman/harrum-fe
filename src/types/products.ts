import type { CollectionSeason } from "./posts";

export type ProductPriceType = "purchase" | "wholesale" | "sale" | "custom";

export interface ProductStockRef {
  _id: string;
  name: string;
  brand: string;
  type: string;
  size: string;
}

export interface ProductColor {
  _id?: string;
  color: string;
  quantity: number;
  media: string;
}

export interface Product {
  _id: string;
  title: string;
  slug: string;
  description: string;
  stock: ProductStockRef | string;
  priceType: ProductPriceType;
  price: number;
  size: string;
  media?: string;
  collections: CollectionSeason;
  category: string;
  extraCutting: boolean;
  careInstructions: string[];
  colors: ProductColor[];
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GetProductsParams {
  page?: number;
  limit?: number;
  collection?: string;
  category?: string;
  search?: string;
  isAvailable?: boolean;
}

export interface ProductListData {
  products: Product[];
  total: number;
  page: number;
  totalPages: number;
}

export interface UpdateProductPayload {
  title: string;
  description: string;
  collections: string;
  category: string;
  priceType: ProductPriceType;
  price?: number;
  extraCutting: boolean;
  careInstructions: string[];
}

export interface ProductListResponse {
  message: string;
  data: ProductListData;
}

export interface ProductResponse {
  message: string;
  data: Product;
}

export interface ResponseForProduct {
  state: boolean;
  data?: ProductResponse;
  error?: string;
}

export interface ResponseForMultipleProducts {
  state: boolean;
  data?: ProductListResponse;
  error?: string;
}
