import Link from "next/link";

import {
  CATEGORY_LABELS,
  COLLECTION_LABELS,
  filterCollectionPosts,
  getAvailableCategories,
  getAvailableCollections,
} from "@/data/collection-posts";
import type { CollectionCategory, CollectionSeason } from "@/types";
import { CollectionPostCard } from "@/ui/landing";
import { cn } from "@/utils";

interface CollectionsPageProps {
  searchParams: Promise<{
    collection?: string;
    category?: string;
  }>;
}

const CollectionsPage = async ({ searchParams }: CollectionsPageProps) => {
  const { collection, category } = await searchParams;

  const activeCollection = collection as CollectionSeason | undefined;
  const activeCategory = category as CollectionCategory | undefined;

  const posts = filterCollectionPosts({
    collection: activeCollection,
    category: activeCategory,
  });

  const collections = getAvailableCollections();
  const categories = getAvailableCategories(activeCollection);

  const heading = [
    activeCollection ? COLLECTION_LABELS[activeCollection] : null,
    activeCategory ? CATEGORY_LABELS[activeCategory] : null,
  ]
    .filter(Boolean)
    .join(" • ");

  const buildHref = (nextCollection?: CollectionSeason, nextCategory?: CollectionCategory) => {
    const params = new URLSearchParams();

    if (nextCollection) params.set("collection", nextCollection);
    if (nextCategory) params.set("category", nextCategory);

    const query = params.toString();

    return query ? `/collections?${query}` : "/collections";
  };

  return (
    <main className="mx-auto w-[92%] max-w-6xl pt-24 pb-16">
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          {heading || "All Collections"}
        </h1>

        <p className="text-sm text-slate-400">
          {posts.length} {posts.length === 1 ? "post" : "posts"} available
        </p>
      </header>

      <div className="mb-10 space-y-4">
        <div className="flex flex-wrap gap-2">
          <Link
            href={buildHref()}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition",
              !activeCollection
                ? "border-cyan-500 bg-cyan-500/10 text-cyan-300"
                : "border-slate-700 text-slate-300 hover:border-cyan-500/50",
            )}
          >
            All
          </Link>

          {collections.map(item => (
            <Link
              key={item}
              href={buildHref(item)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition",
                activeCollection === item
                  ? "border-cyan-500 bg-cyan-500/10 text-cyan-300"
                  : "border-slate-700 text-slate-300 hover:border-cyan-500/50",
              )}
            >
              {COLLECTION_LABELS[item]}
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={buildHref(activeCollection)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition",
              !activeCategory
                ? "border-cyan-500 bg-cyan-500/10 text-cyan-300"
                : "border-slate-700 text-slate-300 hover:border-cyan-500/50",
            )}
          >
            All categories
          </Link>

          {categories.map(item => (
            <Link
              key={item}
              href={buildHref(activeCollection, item)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition",
                activeCategory === item
                  ? "border-cyan-500 bg-cyan-500/10 text-cyan-300"
                  : "border-slate-700 text-slate-300 hover:border-cyan-500/50",
              )}
            >
              {CATEGORY_LABELS[item]}
            </Link>
          ))}
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-16 text-center">
          <h2 className="text-lg font-semibold text-white">No posts found</h2>

          <p className="mt-2 text-sm text-slate-400">
            We could not find any posts for the selected collection and category.
          </p>

          <Link
            href="/collections"
            className="mt-6 inline-block rounded-full bg-cyan-500 px-5 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400"
          >
            View all posts
          </Link>
        </div>
      ) : (
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map(post => (
            <CollectionPostCard key={post._id} post={post} />
          ))}
        </section>
      )}
    </main>
  );
};

export default CollectionsPage;
