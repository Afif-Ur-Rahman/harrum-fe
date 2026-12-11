"use client";

import { useEffect, useMemo, useState } from "react";

import { getAllProducts } from "@/api/api-call";
import type { Product } from "@/types";
import { showToast } from "@/utils/toast";

import { PRODUCTS_FETCH_LIMIT } from "./constants";

const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [collection, setCollection] = useState("");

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

  return { products, filtered, total, loading, search, setSearch, collection, setCollection };
};

export { useProducts };
