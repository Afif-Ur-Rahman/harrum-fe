"use server";

import { updateTag } from "next/cache";

import { PRODUCTS_TAG } from "@/api/public/products";

export const revalidatePublicProducts = async () => {
  updateTag(PRODUCTS_TAG);
};
