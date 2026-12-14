import { MessageCircle } from "lucide-react";

import { Badge } from "@/components/badge";
import type { Product } from "@/types";
import { COLLECTION_LABELS, getCategoryLabel } from "@/ui/landing";
import { absoluteUrl } from "@/utils";
import { CONTACT_LINKS } from "@/utils/print/shared/constants";

import { formatProductPrice, getUnitLabel } from "./format";

interface ProductDetailsProps {
  product: Product;
}

export const ProductDetails = ({ product }: ProductDetailsProps) => {
  const hasColors = product.colors.length > 0;
  const unit = getUnitLabel(product.size);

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

      <a
        href={inquiryHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-cyan-500 via-blue-500 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-950/30 transition hover:opacity-95 active:scale-[0.98]"
      >
        <MessageCircle aria-hidden="true" className="h-4 w-4" />
        Ask about this on WhatsApp
      </a>

      <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/50 p-5">
        <h2 className="text-sm font-semibold tracking-wide text-slate-300 uppercase">
          Product details
        </h2>

        <div className="grid gap-2 text-sm text-slate-400">
          {hasColors && (
            <div>
              <span className="text-slate-300">Available colors:</span>
              <ul className="mt-1.5 flex flex-wrap gap-1.5">
                {product.colors.map(color => (
                  <li
                    key={color._id ?? color.color}
                    className={`rounded-full border px-2.5 py-0.5 text-xs ${
                      color.quantity === 0
                        ? "border-red-300/20 bg-red-400/10 text-red-300"
                        : "border-white/10 bg-white/8 text-slate-300"
                    }`}
                  >
                    {color.color} ·{" "}
                    {color.quantity === 0 ? "Out of stock" : `${color.quantity} pcs`}
                  </li>
                ))}
              </ul>
            </div>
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
    </div>
  );
};
