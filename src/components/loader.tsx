"use client";

import { useEffect, useState } from "react";

import { HarrumIconLoader } from "@/components";

const FADE_MS = 500;
const TIMEOUT_MS = 10000;

export const PageLoader = () => {
  const [fading, setFading] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const video = reduceMotion
      ? null
      : document.querySelector<HTMLVideoElement>("video[data-hero-video]");

    let cancelled = false;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;

    root.style.overflow = "hidden";

    const pageLoaded = new Promise<void>(resolve => {
      if (document.readyState === "complete") return resolve();
      window.addEventListener("load", () => resolve(), { once: true });
    });

    const videoLoaded = new Promise<void>(resolve => {
      if (!video || video.readyState >= 3) return resolve();
      video.addEventListener("canplay", () => resolve(), { once: true });
      video.addEventListener("error", () => resolve(), { once: true });
    });

    // Never trap the user behind the loader
    const timeout = new Promise<void>(resolve => {
      setTimeout(resolve, TIMEOUT_MS);
    });

    Promise.race([Promise.all([pageLoaded, videoLoaded]), timeout]).then(() => {
      if (cancelled) return;

      root.style.overflow = "";
      setFading(true);
      fadeTimer = setTimeout(() => setMounted(false), FADE_MS);
    });

    return () => {
      cancelled = true;
      root.style.overflow = "";
      clearTimeout(fadeTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <>
      <div
        id="page-loader"
        role="status"
        aria-label="Loading"
        className={`fixed inset-0 z-9998 bg-slate-950 transition-opacity duration-500 ease-in-out ${
          fading ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <HarrumIconLoader />
      </div>

      {/* Without JS the loader would never leave, so hide it */}
      <noscript>
        <style>{"#page-loader{display:none}"}</style>
      </noscript>
    </>
  );
};
