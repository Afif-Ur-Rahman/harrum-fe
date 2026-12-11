"use client";

import { ArrowLeft, Boxes } from "lucide-react";

import { EmptyState } from "@/components";
import { PageLayout } from "@/components/layout";
import { NavigationLink } from "@/components/navigation-link";
import { Loader } from "@/components/ui/loader";

import { ProductForm } from "./form";
import { useAddProduct } from "./useAddProduct";

export const AddProduct = () => {
  const { stocks, loading, submitting, onSubmitProduct } = useAddProduct();

  return (
    <PageLayout>
      <div className="mb-4 flex items-center gap-3">
        <NavigationLink
          href="/products"
          className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-slate-300 shadow-lg shadow-black/10 backdrop-blur-xl transition hover:bg-white/12 hover:text-white active:scale-[0.98]"
          aria-label="Back to products"
        >
          <ArrowLeft className="h-4 w-4" />
        </NavigationLink>

        <div>
          <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">Add Product</h1>
          <p className="mt-1 text-xs text-slate-400">
            Publish a stock item with its images, collection and price
          </p>
        </div>
      </div>

      {loading ? (
        <Loader label="stock items" />
      ) : stocks.length === 0 ? (
        <EmptyState
          icon={Boxes}
          title="No stock items available"
          description="Every stock item already has a product, or no stock has been added yet."
        />
      ) : (
        <ProductForm stocks={stocks} submitting={submitting} onSubmitProduct={onSubmitProduct} />
      )}
    </PageLayout>
  );
};
