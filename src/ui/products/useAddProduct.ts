"use client";

import { useEffect, useMemo, useState } from "react";

import { createProduct, getAllProducts, getAllStocks } from "@/api/api-call";
import { useNavigation } from "@/lib/useNavigation";
import { usePersistStore } from "@/store/presistStore";
import { showToast } from "@/utils/toast";

import { PRODUCTS_FETCH_LIMIT } from "./constants";
import type { ProductFormType } from "./form";

const buildProductFormData = (data: ProductFormType) => {
  const formData = new FormData();

  formData.append("stock", data.stockId);
  formData.append("title", data.title.trim());
  formData.append("description", data.description.trim());
  formData.append("collections", data.collections);
  formData.append("category", data.category);
  formData.append("priceType", data.priceType);
  formData.append("extraCutting", String(data.hasColors && data.extraCutting));
  formData.append("isAvailable", String(data.isAvailable));

  if (data.priceType === "custom") {
    formData.append("price", String(Number(data.price)));
  }

  (data.careInstructions ?? "")
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean)
    .forEach((line, index) => formData.append(`careInstructions[${index}]`, line));

  // Files are appended in the same order as `colors`, the backend maps URL N -> color N
  if (data.hasColors) {
    data.colors.forEach((color, index) => {
      formData.append(`colors[${index}][colorId]`, color.colorId);
      if (color.image) formData.append("media", color.image);
    });
  } else if (data.image) {
    formData.append("media", data.image);
  }

  return formData;
};

const useAddProduct = () => {
  const router = useNavigation();
  const { stocks, stocksLoaded, setStocks } = usePersistStore();

  const [usedStockIds, setUsedStockIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      const [stocksResponse, productsResponse] = await Promise.all([
        stocksLoaded ? null : getAllStocks(),
        getAllProducts({ limit: PRODUCTS_FETCH_LIMIT }),
      ]);

      if (stocksResponse?.error) {
        showToast("error", "Error", stocksResponse.error);
      } else if (stocksResponse) {
        setStocks(stocksResponse.data?.data || []);
      }

      if (productsResponse?.error) {
        showToast("error", "Error", productsResponse.error);
      }

      setUsedStockIds(
        (productsResponse?.data?.data?.products ?? []).map(product =>
          typeof product.stock === "object" ? product.stock._id : product.stock,
        ),
      );

      setLoading(false);
    };

    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A stock item can only have one product
  const availableStocks = useMemo(
    () => stocks.filter(stock => !usedStockIds.includes(stock._id)),
    [stocks, usedStockIds],
  );

  const onSubmitProduct = async (data: ProductFormType) => {
    setSubmitting(true);

    const response = await createProduct(buildProductFormData(data));

    setSubmitting(false);

    if (response?.error || !response?.data) {
      showToast("error", "Error", response?.error || "Failed to create product");
      return false;
    }

    showToast("success", "Success", response.data.message || "Product created successfully");
    router.push("/products");

    return true;
  };

  return { stocks: availableStocks, loading, submitting, onSubmitProduct };
};

export { useAddProduct };
