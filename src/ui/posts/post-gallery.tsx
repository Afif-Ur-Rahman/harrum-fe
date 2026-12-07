"use client";

import Image from "next/image";
import { useState } from "react";

import type { PostVariant } from "@/types";
import { cn, getColorValue } from "@/utils";

interface PostGalleryProps {
  title: string;
  variants: PostVariant[];
  showSwatch?: boolean;
  variantLabel?: string;
}

export const PostGallery = ({
  title,
  variants,
  showSwatch = false,
  variantLabel = "Options",
}: PostGalleryProps) => {
  const [variantIndex, setVariantIndex] = useState(0);
  const [mediaIndex, setMediaIndex] = useState(0);

  const variant = variants[variantIndex];
  const media = variant?.media ?? [];
  const current = media[mediaIndex] ?? media[0];

  const selectVariant = (index: number) => {
    setVariantIndex(index);
    setMediaIndex(0);
  };

  return (
    <div className="space-y-4">
      <div className="relative aspect-4/5 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
        {current ? (
          <Image
            src={current}
            alt={`${title}${variant?.color ? ` - ${variant.color}` : ""}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            No image available
          </div>
        )}
      </div>

      {media.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {media.map((item, index) => (
            <button
              key={item}
              type="button"
              onClick={() => setMediaIndex(index)}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={index === mediaIndex}
              className={cn(
                "relative aspect-square overflow-hidden rounded-lg border bg-slate-950 transition",
                index === mediaIndex
                  ? "border-cyan-400"
                  : "border-slate-800 hover:border-cyan-500/50",
              )}
            >
              <Image
                src={item}
                alt={`${title} thumbnail ${index + 1}`}
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {variants.length > 1 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold tracking-wide text-slate-300 uppercase">
            {variantLabel}
            <span className="ml-2 font-normal text-slate-500 normal-case">{variant?.color}</span>
          </p>

          <div className="flex flex-wrap gap-2">
            {variants.map((item, index) => {
              const isActive = index === variantIndex;

              return (
                <button
                  key={item.stockVariantId}
                  type="button"
                  onClick={() => selectVariant(index)}
                  aria-pressed={isActive}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition",
                    isActive
                      ? "border-cyan-500 bg-cyan-500/10 text-cyan-300"
                      : "border-slate-700 text-slate-300 hover:border-cyan-500/50",
                  )}
                >
                  {showSwatch && item.color && (
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-full border border-white/30"
                      style={{ backgroundColor: getColorValue(item.color) }}
                    />
                  )}
                  {item.color ?? item.size}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
