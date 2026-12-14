"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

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
  outOfStock?: boolean;
}

export const ProductGallery = ({
  title,
  options,
  activeIndex,
  onIndexChange,
  outOfStock = false,
}: ProductGalleryProps) => {
  const total = options.length;
  const hasMultiple = total > 1;
  const safeIndex = Math.min(activeIndex, Math.max(total - 1, 0));
  const current = options[safeIndex];

  const touchStartX = useRef<number | null>(null);

  const goTo = (index: number) => {
    if (total === 0) return;
    onIndexChange((index + total) % total);
  };

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null || !hasMultiple) {
      touchStartX.current = null;
      return;
    }

    const deltaX = event.changedTouches[0].clientX - touchStartX.current;

    if (Math.abs(deltaX) > 40) {
      goTo(safeIndex + (deltaX < 0 ? 1 : -1));
    }

    touchStartX.current = null;
  };

  const activeDotColor = current?.label ? getColorValue(current.label) : "rgb(34 211 238)";

  return (
    <div className="space-y-4">
      <div
        className="relative aspect-4/5 touch-pan-y overflow-hidden rounded-xl border border-slate-800 bg-slate-950"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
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

        {outOfStock && (
          <span className="absolute top-3 right-3 z-10 rounded-full bg-red-950/90 px-3 py-1 text-[11px] font-semibold tracking-widest text-red-300 uppercase ring-1 ring-red-300/30 backdrop-blur ring-inset">
            Out of stock
          </span>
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

            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 rounded-2xl bg-slate-950/60 px-3 py-2 backdrop-blur">
              {current?.label && (
                <span className="text-xs font-semibold tracking-wide text-white capitalize">
                  {current.label}
                </span>
              )}

              <div className="flex items-center gap-1.5">
                {options.map((option, dotIndex) => (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => goTo(dotIndex)}
                    aria-label={`Go to image ${dotIndex + 1}`}
                    aria-current={dotIndex === safeIndex}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300 ease-in-out",
                      dotIndex === safeIndex ? "w-5" : "w-1.5 bg-white/40 hover:bg-white/70",
                    )}
                    style={dotIndex === safeIndex ? { backgroundColor: activeDotColor } : undefined}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
