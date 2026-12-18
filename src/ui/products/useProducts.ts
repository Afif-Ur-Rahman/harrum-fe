"use client";

import { useEffect, useMemo, useState } from "react";

import {
  deleteProduct,
  getAllProducts,
  toggleProductAvailability,
  updateProduct,
} from "@/api/api-call";
import type { Product } from "@/types";
import { showToast } from "@/utils/toast";

import { PRODUCTS_FETCH_LIMIT } from "./constants";
import { EditProductFormType } from "./form";

const buildUpdateFormData = (data: EditProductFormType, product: Product) => {
  const formData = new FormData();

  formData.append("title", data.title.trim());
  formData.append("description", data.description.trim());
  formData.append("collections", data.collections);
  formData.append("category", data.category);
  formData.append("priceType", data.priceType);
  formData.append("extraCutting", String(product.colors.length > 0 && data.extraCutting));

  if (data.priceType === "custom") formData.append("price", String(Number(data.price)));

  const lines = (data.careInstructions ?? "")
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean);

  // an empty value lets the backend clear the list
  if (lines.length === 0) formData.append("careInstructions", "");
  lines.forEach((line, index) => formData.append(`careInstructions[${index}]`, line));

  // Only changed colors are sent. Files are appended in the same order as the colorIds.
  let changed = 0;
  data.colors.forEach(color => {
    if (!color.image) return;
    formData.append(`colors[${changed}][colorId]`, color.colorId);
    formData.append("media", color.image);
    changed += 1;
  });

  if (data.image) formData.append("media", data.image);

  return formData;
};

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [collection, setCollection] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const replaceProduct = (updated: Product) =>
    setProducts(prev => prev.map(item => (item._id === updated._id ? updated : item)));

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await getAllProducts({ limit: PRODUCTS_FETCH_LIMIT });

      if (response?.error) {
        showToast("error", "Error", response.error);
        setLoading(false);
        return;
      }

      setProducts(response?.data?.data?.products || []);
      setTotal(response?.data?.data?.total || 0);
      setLoading(false);
    };

    void fetchProducts();
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter(product => {
      if (collection && product.collections !== collection) return false;

      if (!query) return true;

      const stockName =
        typeof product.stock === "object" ? `${product.stock.name} ${product.stock.brand}` : "";

      return [product.title, product.category, stockName].some(value =>
        value.toLowerCase().includes(query),
      );
    });
  }, [products, search, collection]);

  const onToggleAvailability = async (product: Product) => {
    setTogglingId(product._id);

    const response = await toggleProductAvailability(product._id);

    setTogglingId(null);

    if (response?.error || !response?.data) {
      showToast("error", "Error", response?.error || "Failed to update availability");
      return;
    }

    replaceProduct(response.data.data);
    showToast("success", "Success", response.data.message);
  };

  const onUpdateProduct = async (data: EditProductFormType) => {
    if (!editingProduct) return false;

    setSaving(true);

    const response = await updateProduct(
      editingProduct._id,
      buildUpdateFormData(data, editingProduct),
    );

    setSaving(false);

    if (response?.error || !response?.data) {
      showToast("error", "Error", response?.error || "Failed to update product");
      return false;
    }

    replaceProduct(response.data.data);
    setEditingProduct(null);
    showToast("success", "Success", response.data.message);

    return true;
  };

  const onDeleteProduct = async (
    product: Product,
  ): Promise<{ state: boolean; message?: string; error?: string }> => {
    const response = await deleteProduct(product._id);

    if (response?.error || !response?.data) {
      return { state: false, error: response?.error || "Failed to delete product" };
    }

    setProducts(prev => prev.filter(item => item._id !== product._id));
    setTotal(prev => Math.max(prev - 1, 0));

    return { state: true, message: response.data.message };
  };

  return {
    products,
    filtered,
    total,
    loading,
    search,
    setSearch,
    collection,
    setCollection,
    editingProduct,
    setEditingProduct,
    saving,
    togglingId,
    onToggleAvailability,
    onUpdateProduct,
    onDeleteProduct,
  };
};
