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

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <ProductGallery
        title={product.title}
        options={options}
        activeIndex={activeIndex}
        onIndexChange={setActiveIndex}
        showSwatch={product.colors.length > 0}
        optionLabel="Colors"
      />
      <Details product={product} activeIndex={activeIndex} />
    </div>
  );
};
