"use client";

import { Facebook, Mail, Phone } from "lucide-react";
import Link from "next/link";

import { CONTACT_LINKS } from "@/utils/print/shared/constants";

import { CONTACT } from "./constants";
import { useContact } from "./useContact";

const inputClass =
  "w-full rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-[0.9375rem] text-white placeholder:text-slate-500 outline-none backdrop-blur-md transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20";

export const Contact = () => {
  const { form, status, feedback, isSubmitting, handleChange, handleSubmit } = useContact();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-16 overflow-hidden py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.10),transparent_38%),radial-gradient(circle_at_bottom_left,rgba(244,114,182,0.10),transparent_38%)]"
      />

      <div className="relative mx-auto w-[92%] max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="contact-heading"
            className="text-[1.75rem] leading-[1.15] font-bold tracking-tight text-white sm:text-[2.25rem] lg:text-[2.75rem]"
          >
            {CONTACT.heading}
          </h2>

          <p className="mt-3 text-lg font-medium text-cyan-200 sm:text-xl">{CONTACT.tagline}</p>

          <p className="mt-4 text-[0.9375rem] leading-[1.8] text-slate-300 sm:text-base">
            {CONTACT.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT.quickActions.map(({ icon: Icon, title, description, href, label }) => (
            <Link
              key={title}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/8 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/12"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_40%)]" />

              <article className="relative">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
                  <Icon aria-hidden="true" className="h-5 w-5 text-cyan-300" />
                </div>

                <h3 className="text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>

                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition group-hover:text-cyan-200">
                  {label}
                </span>
              </article>
            </Link>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
            <h3 className="text-xl font-semibold text-white sm:text-2xl">Send Us a Message</h3>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Tell us what you are looking for—fabric type, color, quantity or custom length—and we
              will get back to you.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="03XX-XXXXXXX"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  What do you need?
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="I am looking for cotton fabric for a summer suit..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {feedback && (
                <p
                  className={`text-sm font-medium ${
                    status === "success" ? "text-emerald-300" : "text-rose-300"
                  }`}
                >
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center rounded-2xl bg-linear-to-r from-cyan-500 via-blue-500 to-fuchsia-500 px-8 py-3.5 text-[0.9375rem] font-semibold text-white shadow-lg shadow-cyan-950/30 transition hover:opacity-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Send Inquiry"}
              </button>
            </form>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
            <h3 className="text-xl font-semibold text-white sm:text-2xl">{CONTACT.store.title}</h3>

            <p className="mt-2 text-sm leading-6 text-slate-400">{CONTACT.store.description}</p>

            <ul className="mt-6 space-y-4">
              {CONTACT.services.map(({ icon: Icon, title, description }) => (
                <li key={title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
                    <Icon aria-hidden="true" className="h-5 w-5 text-cyan-300" />
                  </div>

                  <div>
                    <h4 className="text-[0.9375rem] font-semibold text-white">{title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-400">{description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
              <a
                href={CONTACT_LINKS.phone}
                className="flex items-center gap-3 text-sm font-medium text-slate-200 transition hover:text-cyan-300"
              >
                <Phone aria-hidden="true" className="h-4 w-4 text-cyan-300" />
                {CONTACT.store.phone}
              </a>

              <a
                href={CONTACT_LINKS.gmail}
                className="flex items-center gap-3 text-sm font-medium text-slate-200 transition hover:text-cyan-300"
              >
                <Mail aria-hidden="true" className="h-4 w-4 text-cyan-300" />
                {CONTACT.store.email}
              </a>

              <a
                href={CONTACT_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm font-medium text-slate-200 transition hover:text-cyan-300"
              >
                <Facebook aria-hidden="true" className="h-4 w-4 text-cyan-300" />
                {CONTACT.store.facebook}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
