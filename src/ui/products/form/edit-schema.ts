import { z } from "zod";

import { imageFile } from "./schema";

export const editProductSchema = z
  .object({
    title: z.string().trim().min(1, "Title is required"),
    description: z.string().trim().min(1, "Description is required"),
    collections: z.string().min(1, "Collection is required"),
    category: z.string().min(1, "Category is required"),
    priceType: z.enum(["purchase", "wholesale", "sale", "custom"]),
    price: z.string().optional(),
    extraCutting: z.boolean(),
    careInstructions: z.string().optional(),
    colors: z.array(z.object({ colorId: z.string().min(1), image: imageFile })),
    image: imageFile,
  })
  .superRefine((data, ctx) => {
    if (data.priceType === "custom") {
      const price = Number(data.price);

      if (!data.price?.trim() || Number.isNaN(price) || price < 0) {
        ctx.addIssue({ code: "custom", path: ["price"], message: "A valid price is required" });
      }
    }
  });

export type EditProductFormType = z.infer<typeof editProductSchema>;
