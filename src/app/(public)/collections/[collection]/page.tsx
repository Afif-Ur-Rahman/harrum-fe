import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { getPostsByCollection } from "@/api/api-call/collections";
import { CATEGORY_LABELS } from "@/data/collection-posts";
import type { CollectionCategory } from "@/types";
import { COLLECTIONS } from "@/ui/landing";
import { CollectionPostCard } from "@/ui/posts";
import { cn } from "@/utils";

interface CollectionPageProps {
  params: Promise<{ collection: string }>;
  searchParams: Promise<{ category?: string }>;
}

const pillClass = (isActive: boolean) =>
  cn(
    "rounded-full border px-4 py-2 text-sm transition",
    isActive
      ? "border-cyan-500 bg-cyan-500/10 text-cyan-300"
      : "border-slate-700 text-slate-300 hover:border-cyan-500/50",
  );

const PostsSkeleton = () => (
  <div aria-busy="true" aria-label="Loading posts">
    <div className="mb-10 flex flex-wrap gap-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="h-9.5 w-24 animate-pulse rounded-full bg-slate-800/70" />
      ))}
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60"
        >
          <div className="aspect-4/5 w-full animate-pulse bg-slate-800/70" />

          <div className="space-y-2 p-4">
            <div className="h-4 w-3/4 animate-pulse rounded bg-slate-800/70" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-slate-800/70" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const CollectionPosts = async ({
  collection,
  category,
}: {
  collection: string;
  category?: CollectionCategory;
}) => {
  const response = await getPostsByCollection(collection, { category });

  if (!response?.state || !response.data) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-16 text-center">
        <h2 className="text-lg font-semibold text-white">Something went wrong</h2>

        <p className="mt-2 text-sm text-slate-400">
          {response?.error || "We could not load this collection. Please try again."}
        </p>
      </div>
    );
  }

  const { categories, posts } = response.data.data;

  const buildHref = (nextCategory?: CollectionCategory) =>
    nextCategory
      ? `/collections/${collection}?category=${nextCategory}`
      : `/collections/${collection}`;

  return (
    <>
      <div className="mb-10 space-y-4">
        <p className="text-sm text-slate-400">
          {posts.length} {posts.length === 1 ? "post" : "posts"} available
        </p>

        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2">
            <Link href={buildHref()} className={pillClass(!category)}>
              All
            </Link>

            {categories.map(item => (
              <Link key={item} href={buildHref(item)} className={pillClass(category === item)}>
                {CATEGORY_LABELS[item]}
              </Link>
            ))}
          </div>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-16 text-center">
          <h2 className="text-lg font-semibold text-white">No posts found</h2>

          <p className="mt-2 text-sm text-slate-400">
            We could not find any posts for the selected category.
          </p>

          <Link
            href={buildHref()}
            className="mt-6 inline-block rounded-full bg-cyan-500 px-5 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400"
          >
            Clear filter
          </Link>
        </div>
      ) : (
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map(post => (
            <CollectionPostCard key={post._id} post={post} />
          ))}
        </section>
      )}
    </>
  );
};

const CollectionPage = async ({ params, searchParams }: CollectionPageProps) => {
  const { collection } = await params;
  const { category } = await searchParams;

  const group = COLLECTIONS.entries.find(entry => entry.collection === collection);

  if (!group) notFound();

  // Ignore unknown category values instead of showing an empty page or "undefined" heading
  const activeCategory =
    category && Object.hasOwn(CATEGORY_LABELS, category)
      ? (category as CollectionCategory)
      : undefined;

  const heading = [group.label, activeCategory ? CATEGORY_LABELS[activeCategory] : null]
    .filter(Boolean)
    .join(" • ");

  return (
    <main className="mx-auto w-[92%] max-w-6xl pt-24 pb-16">
      <Link
        href="/"
        className="mb-4 inline-block text-sm font-medium text-slate-300 transition hover:text-cyan-300"
      >
        ← All collections
      </Link>

      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">{heading}</h1>

        <p className="max-w-2xl text-sm text-slate-400">{group.description}</p>
      </header>

      <Suspense key={activeCategory ?? "all"} fallback={<PostsSkeleton />}>
        <CollectionPosts collection={collection} category={activeCategory} />
      </Suspense>
    </main>
  );
};

export default CollectionPage;
