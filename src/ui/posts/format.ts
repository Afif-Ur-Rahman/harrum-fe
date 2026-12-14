import type { Product } from "@/types";

const UNIT_LABELS: Record<string, string> = { meters: "meter", pcs: "piece", gz: "gaz" };

export const formatProductPrice = (price: number) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(price);

export const getUnitLabel = (size?: string) => (size ? (UNIT_LABELS[size] ?? size) : "");

export const getProductCover = (product: Product) => product.media ?? product.colors[0]?.media;

export const getGalleryOptions = (product: Product) =>
  product.colors.length > 0
    ? product.colors.map((item, index) => ({
        key: item.colorId ?? String(index),
        label: item.color,
        image: item.media,
      }))
    : product.media
      ? [{ key: "main", label: undefined, image: product.media }]
      : [];
