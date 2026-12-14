import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/badge";
import type { Product } from "@/types";

import { COLLECTION_LABELS, getCategoryLabel } from "../landing";
import { formatProductPrice, getProductCover } from "../products";

interface CollectionPostCardProps {
  product: Product;
}

export const CollectionPostCard = ({ product }: CollectionPostCardProps) => {
  const cover = getProductCover(product);

  const isOutOfStock =
    !product.isAvailable ||
    (product.colors.length > 0 && product.colors.every(color => color.quantity === 0));

  return (
    <Link
      href={`/collections/product/${product.slug}`}
      className="group block overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 transition hover:border-cyan-500/50"
    >
      <div className="relative aspect-4/5 w-full overflow-hidden bg-slate-950">
        {cover ? (
          <Image
            src={cover}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            No image available
          </div>
        )}

        <div className="absolute top-3 left-3 flex max-w-[calc(100%-1.5rem)] flex-wrap gap-2 pr-3">
          <Badge
            label={COLLECTION_LABELS[product.collections]}
            type="info"
            className="border-cyan-300/30 bg-slate-950/70 text-cyan-200 backdrop-blur-md"
          />
          <Badge
            label={getCategoryLabel(product.category)}
            type="basic"
            className="border-white/15 bg-slate-950/70 text-slate-100 backdrop-blur-md"
          />
        </div>

        {isOutOfStock && (
          <span className="absolute top-3 right-3 rounded-full border border-red-300/30 bg-red-950/80 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-red-200 uppercase backdrop-blur-md">
            Out of stock
          </span>
        )}
      </div>

      <div className="space-y-2 p-4">
        <h3 className="text-base font-semibold text-white">{product.title}</h3>

        <p className="text-sm font-semibold text-cyan-300">{formatProductPrice(product.price)}</p>
      </div>
    </Link>
  );
};
