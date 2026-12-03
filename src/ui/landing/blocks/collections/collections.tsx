import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { COLLECTIONS } from "../../constants";

export const Collections = () => {
  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="relative scroll-mt-16 overflow-hidden py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.10),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.10),transparent_38%)]"
      />

      <div className="relative mx-auto w-[92%] max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="collections-heading"
            className="text-[1.75rem] leading-[1.15] font-bold tracking-tight text-white sm:text-[2.25rem] lg:text-[2.75rem]"
          >
            {COLLECTIONS.heading}
          </h2>

          <p className="mt-3 text-lg font-medium text-cyan-200 sm:text-xl">{COLLECTIONS.tagline}</p>

          <p className="mt-4 text-[0.9375rem] leading-[1.8] text-slate-300 sm:text-base">
            {COLLECTIONS.description}
          </p>
        </div>

        <ul className="mt-10 flex flex-wrap justify-center gap-4">
          {COLLECTIONS.items.map(({ slug, title, description, image }) => (
            <li key={slug} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]">
              <Link
                href={`/collections/${slug}`}
                aria-label={`Explore ${title} collection`}
                className="group relative block aspect-4/3 overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 focus-visible:-translate-y-1 focus-visible:border-cyan-300/50 focus-visible:ring-2 focus-visible:ring-cyan-400/40 focus-visible:outline-none sm:aspect-4/5"
              >
                <Image
                  src={image}
                  alt={`${title} fabric`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 92vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-focus-visible:scale-110"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/20 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-3">
                  <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4 backdrop-blur-md transition-colors duration-300 group-hover:bg-slate-950/80 group-focus-visible:bg-slate-950/80">
                    <h3 className="text-lg font-semibold text-white">{title}</h3>

                    <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-in-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 [@media(hover:none)]:grid-rows-[1fr] [@media(hover:none)]:opacity-100">
                      <div className="overflow-hidden">
                        <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>

                        <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">
                          Explore collection
                          <ArrowRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
