"use client";

import { useState } from "react";

import type { Product } from "@/types";

import { Details } from "./details";
import { ProductGallery } from "./product-gallery";

interface GalleryOption {
  key: string;
  label?: string;
  image: string;
}

interface ProductDetailProps {
  product: Product;
  options: GalleryOption[];
}

export const ProductDetails = ({ product, options }: ProductDetailProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const hasColors = product.colors.length > 0;
  const selectedColor = hasColors
    ? product.colors[Math.min(activeIndex, product.colors.length - 1)]
    : undefined;

  const outOfStock = selectedColor ? selectedColor.quantity === 0 : !product.isAvailable;

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <ProductGallery
        title={product.title}
        options={options}
        activeIndex={activeIndex}
        onIndexChange={setActiveIndex}
        outOfStock={outOfStock}
      />
      <Details product={product} activeIndex={activeIndex} outOfStock={outOfStock} />
    </div>
  );
};
