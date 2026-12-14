"use client";

import { MessageCircle, Minus, Plus, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

import { Badge } from "@/components/badge";
import type { Product } from "@/types";
import { COLLECTION_LABELS, getCategoryLabel } from "@/ui/landing";
import { absoluteUrl } from "@/utils";
import { cn } from "@/utils";
import { CONTACT_LINKS } from "@/utils/print/shared/constants";

import { formatProductPrice, getUnitLabel } from "../format";

interface DetailsProps {
  product: Product;
  activeIndex: number;
}

export const Details = ({ product, activeIndex }: DetailsProps) => {
  const hasColors = product.colors.length > 0;
  const unit = getUnitLabel(product.size);

  const selectedColor = hasColors
    ? product.colors[Math.min(activeIndex, product.colors.length - 1)]
    : undefined;

  const available = selectedColor ? selectedColor.quantity : null;
  const outOfStock = available === 0;

  const [quantity, setQuantity] = useState(1);
  const [toastVisible, setToastVisible] = useState(false);

  // Reset the quantity whenever the selected color changes
  useEffect(() => {
    setQuantity(1);
  }, [activeIndex]);

  // Keep the quantity within the selected color's available stock
  useEffect(() => {
    if (available !== null && quantity > available) {
      setQuantity(Math.max(available, 1));
    }
  }, [available, quantity]);

  useEffect(() => {
    if (!toastVisible) return;
    const timer = setTimeout(() => setToastVisible(false), 2500);
    return () => clearTimeout(timer);
  }, [toastVisible]);

  const decrease = () => setQuantity(q => Math.max(1, q - 1));
  const increase = () =>
    setQuantity(q => (available !== null ? Math.min(available, q + 1) : q + 1));

  const handleAddToBucket = () => {
    if (outOfStock) return;
    setToastVisible(true);
  };

  const inquiryHref = `${CONTACT_LINKS.whatsapp}?text=${encodeURIComponent(
    `Hi, I'm interested in "${product.title}" (${absoluteUrl(`/collections/product/${product.slug}`)}). Is it available?`,
  )}`;

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <Badge label={COLLECTION_LABELS[product.collections]} type="info" />
          <Badge label={getCategoryLabel(product.category)} type="basic" />
        </div>

        <h1 className="text-3xl font-bold text-white">{product.title}</h1>

        <p className="text-2xl font-semibold text-cyan-300">
          {formatProductPrice(product.price)}
          {unit && <span className="ml-1.5 text-sm font-normal text-slate-400">/ {unit}</span>}
        </p>

        <p className="text-slate-400">{product.description}</p>
      </div>

      {selectedColor && (
        <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3">
          <span className="text-sm text-slate-300">
            Selected color:{" "}
            <span className="font-semibold text-white capitalize">{selectedColor.color}</span>
          </span>
          <span
            className={cn("text-xs font-medium", outOfStock ? "text-red-300" : "text-emerald-300")}
          >
            {outOfStock ? "Out of stock" : `${available} pcs available`}
          </span>
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-300">Quantity</span>
          {available === null && <span className="text-xs text-slate-400">In stock</span>}
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex items-center rounded-xl border border-slate-700 bg-slate-900/60">
            <button
              type="button"
              onClick={decrease}
              disabled={outOfStock || quantity <= 1}
              aria-label="Decrease quantity"
              className="flex h-10 w-10 items-center justify-center rounded-l-xl text-slate-300 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus className="h-4 w-4" />
            </button>

            <span className="w-12 text-center text-sm font-semibold text-white">{quantity}</span>

            <button
              type="button"
              onClick={increase}
              disabled={outOfStock || (available !== null && quantity >= available)}
              aria-label="Increase quantity"
              className="flex h-10 w-10 items-center justify-center rounded-r-xl text-slate-300 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleAddToBucket}
        disabled={outOfStock}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-cyan-500 via-blue-500 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-950/30 transition hover:opacity-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:opacity-50"
      >
        <ShoppingBag aria-hidden="true" className="h-4 w-4" />
        {outOfStock ? "Out of stock" : "Add to bucket"}
      </button>

      <a
        href={inquiryHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-cyan-300"
      >
        <MessageCircle aria-hidden="true" className="h-4 w-4" />
        Ask about this on WhatsApp
      </a>

      <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/50 p-5">
        <h2 className="text-sm font-semibold tracking-wide text-slate-300 uppercase">
          Product details
        </h2>

        <div className="grid gap-2 text-sm text-slate-400">
          {selectedColor && (
            <p>
              <span className="text-slate-300">Available quantity:</span>{" "}
              <span className={outOfStock ? "text-red-300" : "text-emerald-300"}>
                {outOfStock ? "Out of stock" : `${available} pcs`}
              </span>
            </p>
          )}

          {hasColors && (
            <p>
              <span className="text-slate-300">Colors:</span> {product.colors.length}
            </p>
          )}

          {hasColors && (
            <p>
              <span className="text-slate-300">Extra cutting:</span>{" "}
              {product.extraCutting ? "Available" : "Not available"}
            </p>
          )}

          {unit && (
            <p>
              <span className="text-slate-300">Sold per:</span> {unit}
            </p>
          )}
        </div>
      </div>

      {product.careInstructions.length > 0 && (
        <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/50 p-5">
          <h2 className="text-sm font-semibold tracking-wide text-slate-300 uppercase">
            Care instructions
          </h2>

          <ul className="space-y-2 text-sm text-slate-400">
            {product.careInstructions.map(instruction => (
              <li key={instruction} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                {instruction}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div
        role="status"
        aria-live="polite"
        className={cn(
          "fixed right-6 bottom-6 z-50 transition-all duration-300 ease-in-out",
          toastVisible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <div className="flex items-center gap-2 rounded-xl border border-cyan-300/30 bg-slate-900/95 px-4 py-3 text-sm font-medium text-white shadow-xl shadow-black/30 backdrop-blur">
          <ShoppingBag className="h-4 w-4 text-cyan-300" />
          Added to bucket list
        </div>
      </div>
    </div>
  );
};
