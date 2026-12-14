import { API_URL } from "@/constants";
import type { GetProductsParams, Product, ProductListResponse, ProductResponse } from "@/types";

export const PRODUCTS_TAG = "products";
export const PUBLIC_PRODUCTS_LIMIT = 500;

const REVALIDATE_SECONDS = 60;

class ApiError extends Error {
  constructor(readonly status: number) {
    super(`Request failed with status ${status}`);
  }
}

const request = async <T>(path: string): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { Accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS, tags: [PRODUCTS_TAG] },
  });

  if (!response.ok) throw new ApiError(response.status);

  return response.json() as Promise<T>;
};

export const getPublicProducts = async (
  params: Pick<GetProductsParams, "collection" | "category" | "limit"> = {},
): Promise<Product[]> => {
  const query = new URLSearchParams({ limit: String(params.limit ?? PUBLIC_PRODUCTS_LIMIT) });

  if (params.collection) query.set("collection", params.collection);
  if (params.category) query.set("category", params.category);

  const { data } = await request<ProductListResponse>(`/products?${query}`);

  return data.products;
};

export const getPublicProductBySlug = async (slug: string): Promise<Product | null> => {
  try {
    const { data } = await request<ProductResponse>(`/products/slug/${encodeURIComponent(slug)}`);
    return data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
};
