import Link from "next/link";
import { notFound } from "next/navigation";

import { getPublicProducts } from "@/api/public/products";
import { JsonLd } from "@/components";
import type { Product } from "@/types";
import { COLLECTIONS, getCategoryLabel } from "@/ui/landing";
import { CollectionPostCard } from "@/ui/posts";
import { cn, absoluteUrl } from "@/utils";

import type { Metadata } from "next";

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

const normalizeCategory = (category?: string) => category?.trim().toLowerCase() || undefined;

const buildPath = (collection: string, category?: string) =>
  category ? `/collections/${collection}?category=${category}` : `/collections/${collection}`;

const buildHeading = (label: string, category?: string) =>
  [label, category ? getCategoryLabel(category) : null].filter(Boolean).join(" • ");

export async function generateMetadata({
  params,
  searchParams,
}: CollectionPageProps): Promise<Metadata> {
  const { collection } = await params;
  const category = normalizeCategory((await searchParams).category);
  const group = COLLECTIONS.entries.find(entry => entry.collection === collection);

  if (!group) return { title: "Collection not found", robots: { index: false } };

  const title = `${buildHeading(group.label, category)} | Harrum Cloth House`;
  const path = buildPath(collection, category);

  return {
    title,
    description: group.description,
    alternates: { canonical: path },
    openGraph: { title, description: group.description, url: path, type: "website" },
  };
}

const CollectionPosts = async ({
  collection,
  category,
  heading,
}: {
  collection: string;
  category?: string;
  heading: string;
}) => {
  let products: Product[];

  try {
    products = await getPublicProducts({ collection });
  } catch {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-16 text-center">
        <h2 className="text-lg font-semibold text-white">Something went wrong</h2>
        <p className="mt-2 text-sm text-slate-400">
          We could not load this collection. Please try again.
        </p>
      </div>
    );
  }

  const categories = Array.from(new Set(products.map(product => product.category))).sort();
  const posts = category ? products.filter(product => product.category === category) : products;

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: heading,
    itemListElement: posts.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/collections/product/${product.slug}`),
      name: product.title,
    })),
  };

  return (
    <>
      <JsonLd data={itemList} />

      <div className="mb-10 space-y-4">
        <p className="text-sm text-slate-400">
          {posts.length} {posts.length === 1 ? "post" : "posts"} available
        </p>

        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2">
            <Link href={buildPath(collection)} className={pillClass(!category)}>
              All
            </Link>

            {categories.map(item => (
              <Link
                key={item}
                href={buildPath(collection, item)}
                className={pillClass(category === item)}
              >
                {getCategoryLabel(item)}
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
            href={buildPath(collection)}
            className="mt-6 inline-block rounded-full bg-cyan-500 px-5 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400"
          >
            Clear filter
          </Link>
        </div>
      ) : (
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map(product => (
            <CollectionPostCard key={product._id} product={product} />
          ))}
        </section>
      )}
    </>
  );
};

const CollectionPage = async ({ params, searchParams }: CollectionPageProps) => {
  const { collection } = await params;
  const category = normalizeCategory((await searchParams).category);

  const group = COLLECTIONS.entries.find(entry => entry.collection === collection);

  if (!group) notFound();

  const heading = buildHeading(group.label, category);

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

      <CollectionPosts collection={collection} category={category} heading={heading} />
    </main>
  );
};

export default CollectionPage;
