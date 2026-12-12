"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { BadgeDollarSign, FolderTree, Layers, Loader2, Tag, Type } from "lucide-react";
import { FormProvider, useForm, useWatch } from "react-hook-form";

import { FormInput } from "@/components";
import type { Product } from "@/types";

import { CheckboxField } from "./checkbox-field";

import { CATEGORY_OPTIONS, COLLECTION_OPTIONS, PRICE_TYPE_OPTIONS } from "../constants";
import { editProductSchema, type EditProductFormType } from "../form/edit-schema";

interface EditProductFormProps {
  product: Product;
  saving: boolean;
  onSubmit: (data: EditProductFormType) => Promise<boolean>;
}

export const EditProductForm = ({ product, saving, onSubmit }: EditProductFormProps) => {
  const hasColors = product.colors.length > 0;

  const form = useForm<EditProductFormType>({
    resolver: zodResolver(editProductSchema),
    reValidateMode: "onChange",
    defaultValues: {
      title: product.title,
      description: product.description,
      collections: product.collections,
      category: product.category,
      priceType: product.priceType,
      price: product.priceType === "custom" ? String(product.price) : "",
      extraCutting: product.extraCutting,
      careInstructions: product.careInstructions.join("\n"),
    },
  });

  const priceType = useWatch({ control: form.control, name: "priceType" });

  const handleSubmit = form.handleSubmit(async data => {
    await onSubmit(data);
  });

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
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

        <FormInput
          field="description"
          type="textarea"
          placeholder="Description"
          required
          compact
          borderRounded="rounded-lg"
        />

        <FormInput
          field="careInstructions"
          type="textarea"
          placeholder="Care instructions (one per line)"
          compact
          borderRounded="rounded-lg"
        />

        {hasColors && <CheckboxField field="extraCutting" label="Extra cutting available" />}

        <button
          type="submit"
          disabled={saving}
          className="mt-1 flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-cyan-500 via-blue-500 to-fuchsia-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-950/30 transition-all hover:opacity-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          {saving ? "Saving…" : "Update Product"}
        </button>
      </form>
    </FormProvider>
  );
};
