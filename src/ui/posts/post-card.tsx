import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/badge";
import type { Product } from "@/types";

import { COLLECTION_LABELS, getCategoryLabel } from "../landing";
import { formatProductPrice, getProductCover, getUnitLabel } from "../products";

interface CollectionPostCardProps {
  product: Product;
}

export const CollectionPostCard = ({ product }: CollectionPostCardProps) => {
  const cover = getProductCover(product);
  const unit = getUnitLabel(product.size);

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

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <Badge label={COLLECTION_LABELS[product.collections]} type="info" />
          <Badge label={getCategoryLabel(product.category)} type="basic" />
        </div>
      </div>

      <div className="space-y-2 p-4">
        <h3 className="text-base font-semibold text-white">{product.title}</h3>

        <p className="text-sm font-semibold text-cyan-300">
          {formatProductPrice(product.price)}
          {unit && <span className="ml-1 text-xs font-normal text-slate-400">/ {unit}</span>}
        </p>
      </div>
    </Link>
  );
};
