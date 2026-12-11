import { Vendor } from "./vendors";

export interface StockVariant {
  _id?: string;
  color: string;
  quantity: number;
}

export interface StockHistory {
  _id: string;
  vendor: Pick<Vendor, "_id" | "name" | "phone"> | string;
  purchasePrice: number;
  wholesalePrice: number;
  salePrice: number;
  quantity?: number;
  variants: StockVariant[];
  date: string;
}

export interface Stock {
  _id: string;
  name: string;
  brand: string;
  vendor: Pick<Vendor, "_id" | "name" | "phone"> | string;
  type: string;
  purchasePrice: number;
  wholesalePrice: number;
  salePrice: number;
  quantity?: number;
  variants: StockVariant[];
  size: string;
  history: StockHistory[];
  createdAt: string;
  updatedAt: string;
}

export interface AddStockPayload {
  purchasePrice: number;
  wholesalePrice: number;
  salePrice: number;
  quantity?: number;
  variants: StockVariant[];
}

export interface StockResponseMultiple {
  message: string;
  data: Stock[];
}

export interface ResponseForMultipleStocks {
  state: boolean;
  data?: StockResponseMultiple;
  error?: string;
}
