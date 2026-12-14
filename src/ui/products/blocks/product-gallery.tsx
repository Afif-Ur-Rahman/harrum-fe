"use client";

import Image from "next/image";
import { useState } from "react";

import { cn, getColorValue } from "@/utils";

interface GalleryOption {
  key: string;
  label?: string;
  image: string;
}

interface ProductGalleryProps {
  title: string;
  options: GalleryOption[];
  showSwatch?: boolean;
  optionLabel?: string;
}

export const ProductGallery = ({
  title,
  options,
  showSwatch = false,
  optionLabel = "Colors",
}: ProductGalleryProps) => {
  const [index, setIndex] = useState(0);
  const current = options[index];

  return (
    <div className="space-y-4">
      <div className="relative aspect-4/5 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
        {current ? (
          <Image
            src={current.image}
            alt={`${title}${current.label ? ` - ${current.label}` : ""}`}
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

      {options.length > 1 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold tracking-wide text-slate-300 uppercase">
            {optionLabel}
            <span className="ml-2 font-normal text-slate-500 normal-case">{current?.label}</span>
          </p>

          <div className="flex flex-wrap gap-2">
            {options.map((item, itemIndex) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setIndex(itemIndex)}
                aria-pressed={itemIndex === index}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm capitalize transition",
                  itemIndex === index
                    ? "border-cyan-500 bg-cyan-500/10 text-cyan-300"
                    : "border-slate-700 text-slate-300 hover:border-cyan-500/50",
                )}
              >
                {showSwatch && item.label && (
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 rounded-full border border-white/30"
                    style={{ backgroundColor: getColorValue(item.label) }}
                  />
                )}
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
