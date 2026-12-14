import { Facebook, Mail, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { CONTACT_INFO, CONTACT_LINKS } from "@/utils/print/shared/constants";

import { FOOTER, SHOP_LINK, SITE } from "./constants";

const currentYear = new Date().getFullYear();

export const LandingFooter = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-slate-950/90">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.10),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.10),transparent_35%)]"
      />

      <div className="relative mx-auto w-[92%] max-w-6xl py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label={SITE.name} className="inline-flex items-center">
              <Image
                src="/app-logo.png"
                alt={SITE.name}
                width={1162}
                height={982}
                className="h-16 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">{FOOTER.description}</p>

            <ul aria-label="Follow Harrum Cloth House" className="mt-6 flex gap-3">
              {FOOTER.socialLinks.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/8 text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer quick links">
            <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
              Quick Links
            </h2>

            <ul className="mt-4 space-y-3">
              {FOOTER.quickLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-cyan-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
              Our Products
            </h2>

            <ul className="mt-4 space-y-3">
              {FOOTER.products.map(product => (
                <li key={product} className="text-sm text-slate-400">
                  {product}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
              Get In Touch
            </h2>

            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={CONTACT_LINKS.phone}
                  className="flex items-center gap-3 text-sm text-slate-400 transition hover:text-cyan-300"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 text-cyan-300" />
                  {CONTACT_INFO.phone}
                </a>
              </li>

              <li>
                <a
                  href={CONTACT_LINKS.gmail}
                  className="flex items-center gap-3 text-sm text-slate-400 transition hover:text-cyan-300"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 text-cyan-300" />
                  {CONTACT_INFO.gmail}
                </a>
              </li>

              <li>
                <a
                  href={CONTACT_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-slate-400 transition hover:text-cyan-300"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4 text-cyan-300" />
                  WhatsApp Us
                </a>
              </li>

              <li>
                <a
                  href={CONTACT_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-slate-400 transition hover:text-cyan-300"
                >
                  <Facebook aria-hidden="true" className="h-4 w-4 text-cyan-300" />
                  {CONTACT_INFO.facebook}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-center text-sm text-slate-500 sm:text-left">
            © {currentYear} {SITE.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <Link
              href="/auth/login"
              className="text-xs font-medium text-slate-600 underline decoration-slate-700 underline-offset-4 transition hover:text-slate-400 hover:decoration-slate-500"
            >
              Staff
            </Link>

            <Link
              href={SHOP_LINK.href}
              className="rounded-2xl border border-white/15 bg-white/8 px-5 py-2 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
            >
              {SHOP_LINK.label}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
