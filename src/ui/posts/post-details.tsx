import { MessageCircle } from "lucide-react";

import { Badge } from "@/components/badge";
import { CATEGORY_LABELS, COLLECTION_LABELS } from "@/data/collection-posts";
import { CollectionPost } from "@/types";
import { CONTACT_LINKS } from "@/utils/print/shared/constants";

interface PostDetailsProps {
  post: CollectionPost;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(price);

const NO_COLOR_CATEGORIES = ["perfume", "body-spray"];

export const PostDetails = async ({ post }: PostDetailsProps) => {
  const isFabric = !NO_COLOR_CATEGORIES.includes(post.category);

  const inquiryHref = `${CONTACT_LINKS.whatsapp}?text=${encodeURIComponent(
    `Hi, I'm interested in "${post.title}" (Stock ID: ${post.stockId}). Is it available?`,
  )}`;

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <Badge label={COLLECTION_LABELS[post.collection]} type="info" />

          <Badge label={CATEGORY_LABELS[post.category]} type="basic" />
        </div>

        <h1 className="text-3xl font-bold text-white">{post.title}</h1>

        <p className="text-2xl font-semibold text-cyan-300">{formatPrice(post.price)}</p>

        <p className="text-slate-400">{post.description}</p>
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
          <p>
            <span className="text-slate-300">Stock ID:</span> {post.stockId}
          </p>

          <p>
            <span className="text-slate-300">{isFabric ? "Colors" : "Sizes"}:</span>{" "}
            {post.variants.length}
          </p>

          {isFabric && (
            <p>
              <span className="text-slate-300">Extra cutting:</span>{" "}
              {post.extraCutting ? "Available" : "Not available"}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/50 p-5">
        <h2 className="text-sm font-semibold tracking-wide text-slate-300 uppercase">
          Care instructions
        </h2>

        <ul className="space-y-2 text-sm text-slate-400">
          {post.careInstructions.map(instruction => (
            <li key={instruction} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
              {instruction}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
