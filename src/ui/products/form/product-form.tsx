"use client";

import { BadgeDollarSign, Boxes, FolderTree, Layers, Loader2, Tag, Type } from "lucide-react";
import { FormProvider, useWatch } from "react-hook-form";

import { FormInput } from "@/components";
import type { Stock } from "@/types";
import { NO_COLOR_VARIANT_TYPES } from "@/ui/stock/constants";

import { useProductForm } from "./form";
import { ProductFormType } from "./schema";

import { CheckboxField, ColorMediaPicker, ImagePicker } from "../blocks";
import { CATEGORY_OPTIONS, COLLECTION_OPTIONS, PRICE_TYPE_OPTIONS } from "../constants";

interface ProductFormProps {
  stocks: Stock[];
  submitting: boolean;
  onSubmitProduct: (data: ProductFormType) => Promise<boolean>;
}

export const ProductForm = ({ stocks, submitting, onSubmitProduct }: ProductFormProps) => {
  const form = useProductForm();

  const stockId = useWatch({ control: form.control, name: "stockId" });
  const priceType = useWatch({ control: form.control, name: "priceType" });
  const hasColors = useWatch({ control: form.control, name: "hasColors" });

  const selectedStock = stocks.find(stock => stock._id === stockId);

  const stockOptions = stocks.map(stock => ({
    label: `${stock.name} - ${stock.brand}`,
    value: stock._id,
  }));

  const colorOptions = (selectedStock?.variants ?? [])
    .filter(variant => variant._id)
    .map(variant => ({ _id: variant._id as string, color: variant.color }));

  const handleStockChange = (value: string) => {
    const stock = stocks.find(item => item._id === value);

    if (!stock) return;

    form.setValue("hasColors", !NO_COLOR_VARIANT_TYPES.includes(stock.type));
    form.setValue("colors", []);
    form.setValue("image", null);
    form.setValue("title", `${stock.name} - ${stock.brand}`);
    form.setValue("category", `${stock.type}`);
  };

  const handleSubmit = form.handleSubmit(async data => {
    await onSubmitProduct(data);
  });

  return (
    <FormProvider {...form}>
      <form
        onSubmit={handleSubmit}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/8 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.10),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.08),transparent_35%)]" />

        <div className="relative z-10 flex flex-col gap-3">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <FormInput
              field="stockId"
              type="select"
              placeholder="Select stock item"
              icon={Boxes}
              options={stockOptions}
              onValueChange={handleStockChange}
              required
              compact
              borderRounded="rounded-lg"
            />

            <FormInput
              field="title"
              type="text"
              placeholder="Product title"
              icon={Type}
              required
              compact
              borderRounded="rounded-lg"
            />

            <FormInput
              field="collections"
              type="select"
              placeholder="Select collection"
              icon={Layers}
              options={COLLECTION_OPTIONS}
              required
              compact
              borderRounded="rounded-lg"
            />

            <FormInput
              field="category"
              type="select"
              placeholder="Select category"
              icon={FolderTree}
              options={CATEGORY_OPTIONS}
              required
              compact
              borderRounded="rounded-lg"
            />

            <FormInput
              field="size"
              type="text"
              placeholder="Size"
              icon={Type}
              required
              compact
              borderRounded="rounded-lg"
            />

            <FormInput
              field="priceType"
              type="select"
              placeholder="Select price type"
              icon={Tag}
              options={PRICE_TYPE_OPTIONS}
              required
              compact
              borderRounded="rounded-lg"
            />

            {priceType === "custom" && (
              <FormInput
                field="price"
                type="number"
                placeholder="Custom price (PKR)"
                icon={BadgeDollarSign}
                required
                compact
                borderRounded="rounded-lg"
              />
            )}

            <div className="sm:col-span-2">
              <FormInput
                field="description"
                type="textarea"
                placeholder="Description"
                required
                compact
                borderRounded="rounded-lg"
              />
            </div>

            <div className="sm:col-span-2">
              <FormInput
                field="careInstructions"
                type="textarea"
                placeholder="Care instructions (one per line)"
                compact
                borderRounded="rounded-lg"
              />
            </div>
          </div>

          {selectedStock && (
            <section className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <p className="mb-3 text-[10px] font-semibold tracking-widest text-slate-400 uppercase">
                {hasColors ? "Colors & images" : "Image"}
              </p>

              {hasColors ? (
                <ColorMediaPicker colors={colorOptions} />
              ) : (
                <ImagePicker field="image" />
              )}
            </section>
          )}

          <div className="flex flex-wrap items-center gap-5 pt-1">
            {hasColors && <CheckboxField field="extraCutting" label="Extra cutting available" />}
            <CheckboxField field="isAvailable" label="Available for sale" />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-1 flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-cyan-500 via-blue-500 to-fuchsia-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-950/30 transition-all hover:opacity-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitting ? "Saving…" : "Create Product"}
          </button>
        </div>
      </form>
    </FormProvider>
  );
};
