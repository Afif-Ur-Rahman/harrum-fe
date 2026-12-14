"use client";

import { MessageCircle, Minus, Plus, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

import { Badge } from "@/components/badge";
import type { Product, ProductStockRef } from "@/types";
import { COLLECTION_LABELS, getCategoryLabel } from "@/ui/landing";
import { absoluteUrl } from "@/utils";
import { cn } from "@/utils";
import { CONTACT_LINKS } from "@/utils/print/shared/constants";

import { formatProductPrice } from "../format";

interface DetailsProps {
  product: Product;
  activeIndex: number;
  outOfStock: boolean;
}

export const Details = ({ product, activeIndex, outOfStock }: DetailsProps) => {
  const hasColors = product.colors.length > 0;
  const productStock = product.stock as ProductStockRef;

  const selectedColor = hasColors
    ? product.colors[Math.min(activeIndex, product.colors.length - 1)]
    : undefined;

  const available = selectedColor ? selectedColor.quantity : null;

  const numericSize = Number(product.size);
  const hasNumericSize = Number.isFinite(numericSize) && numericSize > 0;
  const perSizePrice = hasNumericSize ? product.price / numericSize : product.price;

  // Each piece consumes `size` base units from stock
  const sizePerPiece = hasNumericSize ? numericSize : 1;

  const [quantity, setQuantity] = useState(1);
  const [extraCutting, setExtraCutting] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const consumedByQuantity = quantity * sizePerPiece;

  // Remaining stock after the selected number of pieces is set aside
  const maxExtraCutting =
    available !== null ? Math.max(0, available - consumedByQuantity) : Infinity;

  // Reset the selections whenever the selected color changes
  useEffect(() => {
    setQuantity(1);
    setExtraCutting("");
  }, [activeIndex]);

  // Keep the quantity within the selected color's available stock
  useEffect(() => {
    if (available !== null) {
      const maxQuantity = Math.max(1, Math.floor(available / sizePerPiece));
      if (quantity > maxQuantity) {
        setQuantity(maxQuantity);
      }
    }
  }, [available, quantity, sizePerPiece]);

  // Keep extra cutting within the remaining stock whenever it changes
  useEffect(() => {
    setExtraCutting(prev => {
      if (prev === "" || !Number.isFinite(maxExtraCutting)) return prev;
      const numeric = Number(prev);
      if (Number.isNaN(numeric)) return "";
      return String(Math.min(numeric, maxExtraCutting));
    });
  }, [maxExtraCutting]);

  useEffect(() => {
    if (!toastVisible) return;
    const timer = setTimeout(() => setToastVisible(false), 2500);
    return () => clearTimeout(timer);
  }, [toastVisible]);

  const extraCuttingValue = Number(extraCutting) || 0;

  const basePrice = product.price * quantity;
  const extraCuttingPrice = hasNumericSize ? perSizePrice * extraCuttingValue : 0;
  const grandTotal = basePrice + extraCuttingPrice;

  const canIncrease = available === null || (quantity + 1) * sizePerPiece <= available;

  const decrease = () => setQuantity(q => Math.max(1, q - 1));
  const increase = () => setQuantity(q => (canIncrease ? q + 1 : q));

  const handleExtraCuttingChange = (value: string) => {
    if (value === "") {
      setExtraCutting("");
      return;
    }

    const numeric = Number(value);
    if (Number.isNaN(numeric)) return;

    const clamped = Number.isFinite(maxExtraCutting)
      ? Math.min(Math.max(numeric, 0), maxExtraCutting)
      : Math.max(numeric, 0);

    setExtraCutting(String(clamped));
  };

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

        <h1 className="text-2xl font-bold text-white sm:text-3xl">{product.title}</h1>

        <p className="text-xl font-semibold text-cyan-300 sm:text-2xl">
          {formatProductPrice(grandTotal)}
          <span className="ml-1.5 text-sm font-normal text-slate-400">
            / {Number(product.size) * quantity} {productStock.size}{" "}
            {product.extraCutting && extraCuttingValue > 0
              ? `+ Extra Cutting ${extraCuttingValue} ${productStock.size}`
              : ""}
          </span>
        </p>
      </div>

      {!outOfStock && (
        <div className="space-y-4">
          {available !== null && (
            <div className="flex items-center justify-between rounded-xl border border-emerald-300/20 bg-emerald-400/10 px-4 py-2.5">
              <span className="text-sm font-medium text-slate-300">Available</span>
              <span className="text-sm font-semibold text-emerald-300">
                {available} {productStock.size || (available === 1 ? "pc" : "pcs")}
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-2">
              <span className="block text-xs font-medium text-slate-300 sm:text-sm">Quantity</span>

              <div className="flex w-full items-center justify-between rounded-xl border border-slate-700 bg-slate-900/60">
                <button
                  type="button"
                  onClick={decrease}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-9 shrink-0 items-center justify-center rounded-l-xl text-slate-300 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:w-10"
                >
                  <Minus className="h-4 w-4" />
                </button>

                <span className="flex-1 text-center text-sm font-semibold text-white">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={increase}
                  disabled={!canIncrease}
                  aria-label="Increase quantity"
                  className="flex h-10 w-9 shrink-0 items-center justify-center rounded-r-xl text-slate-300 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:w-10"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {product.extraCutting && (
              <div className="space-y-2">
                <span className="block truncate text-xs font-medium text-slate-300 sm:text-sm">
                  Extra cutting ({productStock.size})
                </span>

                <input
                  type="number"
                  min={0}
                  max={Number.isFinite(maxExtraCutting) ? maxExtraCutting : undefined}
                  step="0.01"
                  inputMode="decimal"
                  value={extraCutting}
                  onChange={event => handleExtraCuttingChange(event.target.value)}
                  placeholder="0"
                  className="h-10 w-full [appearance:textfield] rounded-xl border border-slate-700 bg-slate-900/60 px-3 text-sm text-white transition outline-none placeholder:text-slate-600 focus:border-cyan-500/60 sm:px-4 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />

                {Number.isFinite(maxExtraCutting) && (
                  <span className="block text-[11px] text-slate-500">
                    Max {maxExtraCutting} {productStock.size}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      )}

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

        <p className="text-sm text-slate-400">{product.description}</p>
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
