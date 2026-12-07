import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

import { NavigationLink } from "@/components/navigation-link";
import { COLLECTION_LABELS, getCollectionPostBySlug } from "@/data/collection-posts";
import { PostDetails, PostGallery } from "@/ui/posts";

import type { Metadata } from "next";

interface PostDetailsPageProps {
  params: Promise<{ slug: string }>;
}

const NO_COLOR_CATEGORIES = ["perfume", "body-spray"];

export async function generateMetadata({ params }: PostDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getCollectionPostBySlug(slug);

  if (!post) return { title: "Product not found" };

  const cover = post.variants[0]?.media[0];

  return {
    title: `${post.title} | Harrum Cloth House`,
    description: post.description,
    alternates: { canonical: `/collections/product/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "website",
      images: cover ? [{ url: cover, alt: post.title }] : undefined,
    },
  };
}

const PostDetailsPage = async ({ params }: PostDetailsPageProps) => {
  const { slug } = await params;
  const post = getCollectionPostBySlug(slug);

  if (!post) notFound();

  const isFabric = !NO_COLOR_CATEGORIES.includes(post.category);

  return (
    <main className="mx-auto w-[92%] max-w-6xl pt-24 pb-16">
      <NavigationLink
        href={`/collections/${post.collection}?category=${post.category}`}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-cyan-300"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Back to {COLLECTION_LABELS[post.collection]}
      </NavigationLink>

      <div className="grid gap-10 lg:grid-cols-2">
        <PostGallery
          key={post._id}
          title={post.title}
          variants={post.variants}
          showSwatch={isFabric}
          variantLabel={isFabric ? "Colors" : "Sizes"}
        />
        <PostDetails post={post} />
      </div>
    </main>
  );
};

export default PostDetailsPage;
