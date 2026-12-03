"use client";

import { ChevronDown, MessageCircle } from "lucide-react";
import { useState } from "react";

import { CONTACT_LINKS } from "@/utils/print/shared/constants";

import { FAQ } from "../../constants";

export const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-16 overflow-hidden py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.10),transparent_38%),radial-gradient(circle_at_bottom_left,rgba(244,114,182,0.10),transparent_38%)]"
      />

      <div className="relative mx-auto w-[92%] max-w-3xl">
        <div className="text-center">
          <h2
            id="faq-heading"
            className="text-[1.75rem] leading-[1.15] font-bold tracking-tight text-white sm:text-[2.25rem] lg:text-[2.75rem]"
          >
            {FAQ.heading}
          </h2>

          <p className="mt-3 text-lg font-medium text-cyan-200 sm:text-xl">{FAQ.tagline}</p>

          <p className="mt-4 text-[0.9375rem] leading-[1.8] text-slate-300 sm:text-base">
            {FAQ.description}
          </p>
        </div>

        <ul className="mt-10 space-y-3">
          {FAQ.items.map(({ question, answer }, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <li
                key={question}
                className={`relative overflow-hidden rounded-2xl border bg-white/8 shadow-2xl shadow-black/20 backdrop-blur-xl transition-colors duration-300 ${
                  isOpen ? "border-cyan-300/30 bg-white/12" : "border-white/10 hover:bg-white/10"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-[0.9375rem] font-semibold text-white sm:text-base">
                      {question}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
                        isOpen
                          ? "border-cyan-300/30 bg-cyan-400/10 text-cyan-300"
                          : "border-white/10 bg-white/8 text-slate-300"
                      }`}
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-7 text-slate-300">{answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/8 p-5 text-center shadow-2xl shadow-black/20 backdrop-blur-xl sm:flex-row sm:text-left">
          <div>
            <p className="text-base font-semibold text-white">Still have a question?</p>
            <p className="mt-1 text-sm text-slate-400">
              Message us on WhatsApp and we&apos;ll get back to you.
            </p>
          </div>

          <a
            href={CONTACT_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-cyan-500 via-blue-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-950/30 transition hover:opacity-95 active:scale-[0.98]"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};
