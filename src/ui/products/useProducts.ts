"use client";

import { useEffect, useMemo, useState } from "react";

import { getAllProducts, toggleProductAvailability, updateProduct } from "@/api/api-call";
import type { Product, UpdateProductPayload } from "@/types";
import { showToast } from "@/utils/toast";

import { PRODUCTS_FETCH_LIMIT } from "./constants";
import { EditProductFormType } from "./form";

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

    const payload: UpdateProductPayload = {
      title: data.title.trim(),
      description: data.description.trim(),
      collections: data.collections,
      category: data.category,
      priceType: data.priceType,
      extraCutting: editingProduct.colors.length > 0 && data.extraCutting,
      careInstructions: (data.careInstructions ?? "")
        .split("\n")
        .map(line => line.trim())
        .filter(Boolean),
      ...(data.priceType === "custom" ? { price: Number(data.price) } : {}),
    };

    const response = await updateProduct(editingProduct._id, payload);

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
  };
};
