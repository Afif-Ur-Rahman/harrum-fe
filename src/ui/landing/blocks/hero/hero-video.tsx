"use client";

import { useEffect, useRef } from "react";

interface HeroVideoProps {
  src: string;
  poster: string;
}

export const HeroVideo = ({ src, poster }: HeroVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;

    if (!video) return;

    const markReady = () => {
      video.dataset.ready = "true";
    };

    // React doesn't reliably set `muted` as an attribute, and autoplay requires it
    video.muted = true;

    if (video.readyState >= 2) {
      markReady();
    } else {
      video.addEventListener("loadeddata", markReady, { once: true });
    }

    video.play().catch(() => {});

    return () => video.removeEventListener("loadeddata", markReady);
  }, []);

  return (
    <video
      ref={ref}
      data-hero-video
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 ease-in-out data-[ready=true]:opacity-100 motion-reduce:hidden"
    />
  );
};
