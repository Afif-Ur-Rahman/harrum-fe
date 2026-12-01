"use client";

import Image from "next/image";
import Link from "next/link";

import { HeroVideo } from "./hero-video";

import { HERO } from "../../constants";

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-svh w-screen items-center justify-center overflow-hidden"
    >
      <Image
        src={HERO.image}
        alt="Folded unstitched fabrics at Harrum Cloth House"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {HERO.video && <HeroVideo src={HERO.video} poster={HERO.image} />}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.65)_0%,rgba(2,6,23,0.45)_45%,rgba(2,6,23,0.9)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.12),transparent_38%)]"
      />

      <div className="relative z-10 flex w-[90%] flex-col items-center text-center md:w-[70%] lg:w-[55%]">
        <h1 className="text-[1.5rem] leading-[1.1] font-bold tracking-tight text-white sm:text-[2.5rem] lg:text-[3.5rem]">
          {HERO.title}
        </h1>

        <p className="mt-5 w-full text-[1rem] leading-[1.7] text-slate-300 sm:w-[85%] sm:text-[1.125rem] lg:text-[1.25rem]">
          {HERO.description}
        </p>

        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <Link
            href={HERO.primaryCta.href}
            className="flex w-full items-center justify-center rounded-2xl bg-linear-to-r from-cyan-500 via-blue-500 to-fuchsia-500 px-8 py-3.5 text-[0.9375rem] font-semibold text-white shadow-lg shadow-cyan-950/30 transition hover:opacity-95 active:scale-[0.98] sm:w-auto"
          >
            {HERO.primaryCta.label}
          </Link>

          <Link
            href={HERO.secondaryCta.href}
            className="flex w-full items-center justify-center rounded-2xl border border-white/25 bg-white/8 px-8 py-3.5 text-[0.9375rem] font-semibold text-white backdrop-blur-md transition hover:bg-white/15 active:scale-[0.98] sm:w-auto"
          >
            {HERO.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
};
