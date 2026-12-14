import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

import { getPublicProductBySlug, getPublicProducts } from "@/api/public/products";
import { JsonLd } from "@/components";
import { NavigationLink } from "@/components/navigation-link";
import { COLLECTION_LABELS } from "@/ui/landing";
import { getGalleryOptions } from "@/ui/products/blocks/format";
import { ProductDetails } from "@/ui/products/blocks/product-details";
import { ProductGallery } from "@/ui/products/blocks/product-gallery";
import { absoluteUrl } from "@/utils";

import type { Metadata } from "next";

interface ProductDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

// Pre-render every available product. Unknown slugs are rendered on demand.
export async function generateStaticParams() {
  try {
    const products = await getPublicProducts();
    return products.map(product => ({ slug: product.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: ProductDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getPublicProductBySlug(slug);

  if (!product) return { title: "Product not found", robots: { index: false } };

  const [cover] = getGalleryOptions(product);
  const description = product.description.slice(0, 160);

  return {
    title: `${product.title} | Harrum Cloth House`,
    description,
    alternates: { canonical: `/collections/product/${product.slug}` },
    openGraph: {
      title: product.title,
      description,
      type: "website",
      url: `/collections/product/${product.slug}`,
      images: cover ? [{ url: cover.image, alt: product.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description,
      images: cover ? [cover.image] : undefined,
    },
  };
}

const ProductDetailsPage = async ({ params }: ProductDetailsPageProps) => {
  const { slug } = await params;
  const product = await getPublicProductBySlug(slug);

  if (!product) notFound();

  const options = getGalleryOptions(product);
  const hasColors = product.colors.length > 0;
  const url = absoluteUrl(`/collections/product/${product.slug}`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    url,
    sku: product._id,
    image: options.map(option => option.image),
    category: COLLECTION_LABELS[product.collections],
    ...(typeof product.stock === "object" && {
      brand: { "@type": "Brand", name: product.stock.brand },
    }),
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "PKR",
      price: product.price,
      itemCondition: "https://schema.org/NewCondition",
      availability: product.isAvailable
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <main className="mx-auto w-[92%] max-w-6xl pt-24 pb-16">
      <JsonLd data={jsonLd} />

      <NavigationLink
        href={`/collections/${product.collections}?category=${product.category}`}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-cyan-300"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Back to {COLLECTION_LABELS[product.collections]}
      </NavigationLink>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery
          key={product._id}
          title={product.title}
          options={options}
          showSwatch={hasColors}
          optionLabel="Colors"
        />
        <ProductDetails product={product} />
      </div>
    </main>
  );
};

export default ProductDetailsPage;
