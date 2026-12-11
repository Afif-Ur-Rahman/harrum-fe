"use client";

import { Scissors } from "lucide-react";
import Image from "next/image";

import { CATEGORY_LABELS, COLLECTION_LABELS } from "@/data/collection-posts";
import type { CollectionCategory, Product } from "@/types";
import { formatPrice } from "@/utils";

export const ProductCard = ({ product }: { product: Product }) => {
  const cover = product.media ?? product.colors[0]?.media;

  const stockName =
    typeof product.stock === "object" ? `${product.stock.name} - ${product.stock.brand}` : null;

  const categoryLabel = CATEGORY_LABELS[product.category as CollectionCategory] ?? product.category;

  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:border-white/20">
      <div className="relative aspect-4/3 w-full bg-slate-950">
        {cover ? (
          <Image src={cover} alt={product.title} fill className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            No image
          </div>
        )}

        <span
          className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase ring-1 ring-inset ${
            product.isAvailable
              ? "bg-emerald-400/10 text-emerald-300 ring-emerald-300/30"
              : "bg-red-400/10 text-red-300 ring-red-300/30"
          }`}
        >
          {product.isAvailable ? "Available" : "Hidden"}
        </span>
      </div>

      <div className="space-y-3 p-4">
        <div>
          <h3 className="truncate text-sm font-semibold text-white">{product.title}</h3>
          {stockName && <p className="mt-0.5 truncate text-xs text-slate-500">{stockName}</p>}
        </div>

        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-200">
            {COLLECTION_LABELS[product.collections] ?? product.collections}
          </span>

          <span className="rounded-full border border-white/10 bg-white/8 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
            {categoryLabel}
          </span>

          {product.extraCutting && (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/8 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
              <Scissors className="h-3 w-3" />
              Extra cutting
            </span>
          )}
        </div>

        {product.colors.length > 1 && (
          <div className="flex items-center gap-1.5">
            {product.colors.slice(0, 4).map((color, index) => (
              <div
                key={color.color ?? index}
                className="relative h-7 w-7 overflow-hidden rounded-md border border-white/10"
              >
                <Image src={color.media} alt="" fill className="object-cover" />
              </div>
            ))}

            <span className="text-xs text-slate-400">{product.colors.length} colors</span>
          </div>
        )}

        <div className="flex items-end justify-between border-t border-white/10 pt-3">
          <span className="text-[10px] tracking-widest text-slate-500 uppercase">
            {product.priceType} price
          </span>

          <span className="text-lg font-semibold text-cyan-300">
            {formatPrice(product.price)}{" "}
            <span className="text-xs font-normal text-slate-400">PKR</span>
          </span>
        </div>
      </div>
    </article>
  );
};
