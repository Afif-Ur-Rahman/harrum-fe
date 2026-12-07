import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/badge";
import { CATEGORY_LABELS, COLLECTION_LABELS } from "@/data/collection-posts";
import type { CollectionPost } from "@/types";

interface CollectionPostCardProps {
  post: CollectionPost;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(price);

export const CollectionPostCard = ({ post }: CollectionPostCardProps) => {
  const cover = post.variants[0]?.media[0];

  return (
    <Link
      href={`/collections/product/${post.slug}`}
      className="group block overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 transition hover:border-cyan-500/50"
    >
      <div className="relative aspect-4/5 w-full overflow-hidden bg-slate-950">
        {cover ? (
          <Image
            src={cover}
            alt={post.title}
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
          <Badge label={COLLECTION_LABELS[post.collection]} type="info" />

          <Badge label={CATEGORY_LABELS[post.category]} type="basic" />
        </div>
      </div>

      <div className="space-y-2 p-4">
        <h3 className="text-base font-semibold text-white">{post.title}</h3>

        <p className="text-sm font-semibold text-cyan-300">{formatPrice(post.price)}</p>
      </div>
    </Link>
  );
};
