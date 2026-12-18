"use client";

import { Eye, EyeOff, Loader2, Pencil, Scissors, Trash2 } from "lucide-react";
import Image from "next/image";

import { ConfirmationDialog } from "@/components";
import type { CollectionCategory, Product } from "@/types";
import { CATEGORY_LABELS, COLLECTION_LABELS } from "@/ui/landing";
import { formatPrice } from "@/utils";

interface ProductCardProps {
  product: Product;
  toggling: boolean;
  onEdit: (product: Product) => void;
  onToggleAvailability: (product: Product) => void;
  onDelete: (product: Product) => Promise<{ state: boolean; message?: string; error?: string }>;
}

export const ProductCard = ({
  product,
  toggling,
  onEdit,
  onToggleAvailability,
  onDelete,
}: ProductCardProps) => {
  const cover = product.media ?? product.colors[0]?.media;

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
              ? "bg-emerald-950 text-emerald-300 ring-emerald-300/30"
              : "bg-red-950 text-red-300 ring-red-300/30"
          }`}
        >
          {product.isAvailable ? "Available" : "Hidden"}
        </span>
      </div>

      <div className="space-y-3 p-4">
        <div>
          <h3 className="truncate text-sm font-semibold text-white">{product.title}</h3>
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
            {product.colors.slice(0, 4).map(color => (
              <div
                key={color._id ?? color.color}
                title={color.color}
                className={`relative h-7 w-7 overflow-hidden rounded-md border border-white/10 ${
                  color.quantity === 0 ? "opacity-40" : ""
                }`}
              >
                <Image src={color.media} alt={color.color} fill className="object-cover" />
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

        <div className="grid grid-cols-[1fr_1fr_auto] gap-2">
          <button
            type="button"
            onClick={() => onEdit(product)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-300/20 bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/15 hover:text-cyan-200 active:scale-[0.98]"
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit
          </button>

          <button
            type="button"
            disabled={toggling}
            onClick={() => onToggleAvailability(product)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 ${
              product.isAvailable
                ? "border-red-300/20 bg-red-400/10 text-red-300 hover:bg-red-400/15"
                : "border-emerald-300/20 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/15"
            }`}
          >
            {toggling ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : product.isAvailable ? (
              <EyeOff className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5" />
            )}
            {product.isAvailable ? "Hide" : "Make available"}
          </button>

          <ConfirmationDialog
            title="Delete Product"
            description={`Are you sure you want to delete "${product.title}"? Its images will be removed permanently.`}
            saveButtonTitle="Delete"
            confirmAction={() => onDelete(product)}
            trigger={
              <button
                type="button"
                aria-label={`Delete ${product.title}`}
                className="inline-flex h-full items-center justify-center rounded-xl border border-red-300/20 bg-red-400/10 px-3 text-red-300 transition hover:bg-red-400/15 hover:text-red-200 active:scale-[0.98]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            }
          />
        </div>
      </div>
    </article>
  );
};
