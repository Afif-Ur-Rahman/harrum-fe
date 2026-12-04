import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/badge";
import {
  CATEGORY_LABELS,
  COLLECTION_LABELS,
  getCollectionPostBySlug,
} from "@/data/collection-posts";

interface PostDetailsPageProps {
  params: Promise<{ slug: string }>;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(price);

const PostDetailsPage = async ({ params }: PostDetailsPageProps) => {
  const { slug } = await params;
  const post = getCollectionPostBySlug(slug);

  if (!post) notFound();

  const cover = post.variants[0]?.media[0];
  const media = post.variants[0]?.media ?? [];

  return (
    <main className="mx-auto w-[92%] max-w-6xl pt-24 pb-16">
      <Link
        href={`/collections?collection=${post.collection}&category=${post.category}`}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-cyan-300"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Back to collection
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="relative aspect-4/5 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
            {cover ? (
              <Image
                src={cover}
                alt={post.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-500">
                No image available
              </div>
            )}
          </div>

          {media.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {media.map(item => (
                <div
                  key={item}
                  className="relative aspect-square overflow-hidden rounded-lg border border-slate-800 bg-slate-950"
                >
                  <Image
                    src={item}
                    alt={`${post.title} media`}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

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

          <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/50 p-5">
            <h2 className="text-sm font-semibold tracking-wide text-slate-300 uppercase">
              Product details
            </h2>

            <div className="grid gap-2 text-sm text-slate-400">
              <p>
                <span className="text-slate-300">Stock ID:</span> {post.stockId}
              </p>

              <p>
                <span className="text-slate-300">Variants:</span> {post.variants.length}
              </p>

              <p>
                <span className="text-slate-300">Extra cutting:</span>{" "}
                {post.extraCutting ? "Available" : "Not available"}
              </p>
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
      </div>
    </main>
  );
};

export default PostDetailsPage;
