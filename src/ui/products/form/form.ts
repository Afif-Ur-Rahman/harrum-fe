import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { productFormSchema, ProductFormType } from "./schema";

export const DEFAULT_PRODUCT_FORM: ProductFormType = {
  stockId: "",
  hasColors: true,
  title: "",
  description: "",
  collections: "",
  category: "",
  priceType: "sale",
  price: "",
  extraCutting: false,
  isAvailable: true,
  careInstructions: "",
  image: null,
  colors: [],
};

export const useProductForm = (defaultValues: ProductFormType = DEFAULT_PRODUCT_FORM) =>
  useForm<ProductFormType>({
    resolver: zodResolver(productFormSchema),
    reValidateMode: "onChange",
    defaultValues,
  });
