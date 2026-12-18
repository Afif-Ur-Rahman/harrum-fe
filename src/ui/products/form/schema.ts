import { z } from "zod";

export const imageFile = z.custom<File | null>(
  value => value === null || (typeof File !== "undefined" && value instanceof File),
  { message: "Invalid image" },
);

export const productColorSchema = z.object({
  colorId: z.string().min(1),
  color: z.string().min(1),
  image: imageFile,
});

export const productFormSchema = z
  .object({
    stockId: z.string().min(1, "Stock item is required"),
    hasColors: z.boolean(),
    title: z.string().trim().min(1, "Title is required"),
    description: z.string().trim().min(1, "Description is required"),
    collections: z.string().min(1, "Collection is required"),
    category: z.string().min(1, "Category is required"),
    priceType: z.enum(["purchase", "wholesale", "sale", "custom"]),
    price: z.string().optional(),
    extraCutting: z.boolean(),
    isAvailable: z.boolean(),
    careInstructions: z.string().optional(),
    image: imageFile,
    colors: z.array(productColorSchema),
  })
  .superRefine((data, ctx) => {
    if (data.priceType === "custom") {
      const price = Number(data.price);

      if (!data.price?.trim() || Number.isNaN(price) || price < 0) {
        ctx.addIssue({ code: "custom", path: ["price"], message: "A valid price is required" });
      }
    }

    if (data.hasColors) {
      if (data.colors.length === 0) {
        ctx.addIssue({
          code: "custom",
          path: ["colors"],
          message: "Select at least one color",
        });
      }

      data.colors.forEach((color, index) => {
        if (!color.image) {
          ctx.addIssue({
            code: "custom",
            path: ["colors", index, "image"],
            message: "Image is required",
          });
        }
      });

      return;
    }

    if (!data.image) {
      ctx.addIssue({ code: "custom", path: ["image"], message: "Image is required" });
    }
  });

export type ProductColorFormType = z.infer<typeof productColorSchema>;
export type ProductFormType = z.infer<typeof productFormSchema>;
