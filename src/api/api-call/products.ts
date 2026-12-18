import type { GetProductsParams, ResponseForMultipleProducts, ResponseForProduct } from "@/types";

import { serverAction } from "../server-action";

export const getAllProducts = async (params?: GetProductsParams) => {
  try {
    const query = new URLSearchParams();
    if (params?.page) query.set("page", String(params.page));
    if (params?.limit) query.set("limit", String(params.limit));
    if (params?.collection) query.set("collection", params.collection);
    if (params?.category) query.set("category", params.category);
    if (params?.search) query.set("search", params.search);
    if (params?.isAvailable !== undefined) query.set("isAvailable", String(params.isAvailable));

    const response = await serverAction({
      url: `/products?${query.toString()}`,
      method: "GET",
    });
    return response as ResponseForMultipleProducts;
  } catch (error) {
    console.error("Failed to get products:", (error as Error).message);
    return null;
  }
};

export const createProduct = async (data: FormData) => {
  try {
    const response = await serverAction({
      url: "/products",
      method: "POST",
      body: data,
    });
    return response as ResponseForProduct;
  } catch (error) {
    console.error("Failed to create product:", (error as Error).message);
    return null;
  }
};

export const updateProduct = async (id: string, data: FormData) => {
  try {
    const response = await serverAction({
      url: `/products/${id}`,
      method: "PUT",
      body: data,
    });
    return response as ResponseForProduct;
  } catch (error) {
    console.error("Failed to update product:", (error as Error).message);
    return null;
  }
};

export const toggleProductAvailability = async (id: string) => {
  try {
    const response = await serverAction({
      url: `/products/${id}/availability`,
      method: "PATCH",
    });
    return response as ResponseForProduct;
  } catch (error) {
    console.error("Failed to toggle availability:", (error as Error).message);
    return null;
  }
};

export const deleteProduct = async (id: string) => {
  try {
    const response = await serverAction({
      url: `/products/${id}`,
      method: "DELETE",
    });
    return response as {
      state: boolean;
      data?: { message: string };
      error?: string;
    };
  } catch (error) {
    console.error("Failed to delete product:", (error as Error).message);
    return null;
  }
};
