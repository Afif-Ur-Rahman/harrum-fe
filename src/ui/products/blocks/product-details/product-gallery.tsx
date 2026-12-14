"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

import { cn, getColorValue } from "@/utils";

interface GalleryOption {
  key: string;
  label?: string;
  image: string;
}

interface ProductGalleryProps {
  title: string;
  options: GalleryOption[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  showSwatch?: boolean;
  optionLabel?: string;
}

export const ProductGallery = ({
  title,
  options,
  activeIndex,
  onIndexChange,
  showSwatch = false,
  optionLabel = "Colors",
}: ProductGalleryProps) => {
  const total = options.length;
  const hasMultiple = total > 1;
  const safeIndex = Math.min(activeIndex, Math.max(total - 1, 0));
  const current = options[safeIndex];

  const goTo = (index: number) => {
    if (total === 0) return;
    onIndexChange((index + total) % total);
  };

  return (
    <div className="space-y-4">
      <div className="relative aspect-4/5 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
        <div
          className="flex h-full transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${safeIndex * 100}%)` }}
        >
          {options.map(option => (
            <div key={option.key} className="relative h-full w-full shrink-0">
              <Image
                src={option.image}
                alt={`${title}${option.label ? ` - ${option.label}` : ""}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {total === 0 && (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            No image available
          </div>
        )}

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              aria-label="Previous image"
              className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-white/20 bg-slate-950/60 p-2 text-white backdrop-blur transition hover:border-cyan-300/50 hover:text-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-400/40 focus-visible:outline-none"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              aria-label="Next image"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-white/20 bg-slate-950/60 p-2 text-white backdrop-blur transition hover:border-cyan-300/50 hover:text-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-400/40 focus-visible:outline-none"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-slate-950/60 px-2.5 py-1.5 backdrop-blur">
              {options.map((option, dotIndex) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => goTo(dotIndex)}
                  aria-label={`Go to image ${dotIndex + 1}`}
                  aria-current={dotIndex === safeIndex}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300 ease-in-out",
                    dotIndex === safeIndex
                      ? "w-5 bg-cyan-400"
                      : "w-1.5 bg-white/40 hover:bg-white/70",
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {hasMultiple && (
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
                onClick={() => goTo(itemIndex)}
                aria-pressed={itemIndex === safeIndex}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm capitalize transition",
                  itemIndex === safeIndex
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
