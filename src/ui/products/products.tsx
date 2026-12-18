"use client";

import { Package, Plus, Search } from "lucide-react";

import { EmptyState, ReuseableDialog } from "@/components";
import { PageLayout } from "@/components/layout";
import { NavigationLink } from "@/components/navigation-link";
import { Loader } from "@/components/ui/loader";

import { EditProductForm, ProductCard, ProductsSearch } from "./blocks";
import { COLLECTION_OPTIONS } from "./constants";
import { useProducts } from "./useProducts";

const pillClass = (isActive: boolean) =>
  `rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide transition active:scale-[0.98] ${
    isActive
      ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-100"
      : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
  }`;

export const Products = () => {
  const {
    products,
    filtered,
    total,
    loading,
    search,
    setSearch,
    collection,
    setCollection,
    editingProduct,
    setEditingProduct,
    saving,
    togglingId,
    onToggleAvailability,
    onUpdateProduct,
    onDeleteProduct,
  } = useProducts();

  const hasActiveQuery = Boolean(search.trim()) || collection !== "";

  return (
    <PageLayout>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/8">
            <Package className="h-5 w-5 text-cyan-300" />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">Products</h1>
            <p className="mt-1 text-xs text-slate-400">
              {total} product{total !== 1 ? "s" : ""}
              {hasActiveQuery ? ` · ${filtered.length} matching` : ""}
            </p>
          </div>
        </div>

        <NavigationLink
          href="/products/add"
          className="flex shrink-0 items-center gap-2 rounded-2xl border border-white/10 bg-white/8 px-4 py-2.5 text-sm font-medium text-slate-300 shadow-lg shadow-black/10 backdrop-blur-xl transition hover:bg-white/12 hover:text-white active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Add Product</span>
        </NavigationLink>
      </div>

      <div className="mb-6 flex flex-col gap-3">
        <ProductsSearch value={search} onChange={setSearch} />

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCollection("")}
            className={pillClass(collection === "")}
          >
            All
          </button>

          {COLLECTION_OPTIONS.map(option => (
            <button
              key={option.value}
              type="button"
              onClick={() => setCollection(option.value)}
              className={pillClass(collection === option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <Loader label="products" />
      ) : products.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No products yet"
          description="Create your first product using Add Product."
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No matching products"
          description="Try a different search or collection."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {filtered.map(product => (
            <ProductCard
              key={product._id}
              product={product}
              toggling={togglingId === product._id}
              onEdit={setEditingProduct}
              onToggleAvailability={onToggleAvailability}
              onDelete={onDeleteProduct}
            />
          ))}
        </div>
      )}
      <ReuseableDialog
        title="Edit Product"
        open={!!editingProduct}
        setOpen={open => {
          if (!open) setEditingProduct(null);
        }}
        content={
          editingProduct ? (
            <EditProductForm
              key={editingProduct._id}
              product={editingProduct}
              saving={saving}
              onSubmit={onUpdateProduct}
            />
          ) : null
        }
      />
    </PageLayout>
  );
};
