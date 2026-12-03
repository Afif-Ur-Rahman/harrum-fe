import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CommingSoon } from "@/components/comming-soon";
import { COLLECTIONS, SITE } from "@/ui/landing/constants";

import type { Metadata } from "next";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return COLLECTIONS.items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = COLLECTIONS.items.find(item => item.slug === slug);

  if (!collection) return {};

  return {
    title: `${collection.title} | ${SITE.name}`,
    description: collection.description,
    alternates: { canonical: `/collections/${collection.slug}` },
  };
}

const CollectionPage = async ({ params }: CollectionPageProps) => {
  const { slug } = await params;
  const collection = COLLECTIONS.items.find(item => item.slug === slug);

  if (!collection) notFound();

  return (
    <main className="mx-auto w-[92%] max-w-6xl pt-24 pb-16">
      <Link
        href="/#collections"
        className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-cyan-300"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        All collections
      </Link>

      <div className="flex min-h-[70svh] *:flex-1">
        <CommingSoon title={collection.title} description={collection.description} />
      </div>
    </main>
  );
};

export default CollectionPage;
