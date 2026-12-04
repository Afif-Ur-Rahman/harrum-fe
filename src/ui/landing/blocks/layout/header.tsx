"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { CollectionsDesktopMenu, CollectionsMobileMenu } from "./collections-menu";

import { NAV_LINKS, SHOP_LINK } from "../../constants";

const SCROLL_THRESHOLD = 10;

const SECTION_IDS = NAV_LINKS.map(link => link.href.split("#")[1]);

const underline = (isActive: boolean) =>
  `after:absolute after:bottom-[0.125rem] after:h-[2px] after:origin-left after:rounded-full after:bg-linear-to-r after:from-cyan-400 after:to-fuchsia-400 after:transition-transform after:duration-300 after:ease-in-out ${
    isActive ? "after:scale-x-100" : "after:scale-x-0"
  }`;

const isCollectionsLink = (href: string) => href.endsWith("#collections");

const desktopItemClass = (isActive: boolean) =>
  `relative inline-flex items-center rounded-xl px-4 py-2 text-[0.875rem] font-medium transition after:inset-x-[16%] hover:bg-white/10 hover:text-white ${underline(isActive)} ${
    isActive ? "text-white" : "text-slate-200"
  }`;

export const LandingHeader = () => {
  const pathname = usePathname();

  const headerRef = useRef<HTMLElement>(null);

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>("home");

  const activeId = pathname === "/" ? active : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = SECTION_IDS.map(id => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );

    sections.forEach(section => observer.observe(section));

    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (atBottom) setActive(sections[sections.length - 1].id);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = href.split("#")[1];

    if (pathname !== "/" || !id) return;

    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    const section = document.getElementById(id);

    if (!section) return;

    e.preventDefault();

    section.scrollIntoView({ behavior: "smooth", block: "start" });

    window.history.replaceState(window.history.state, "", href);
  };

  const isLinkActive = (href: string) => {
    const sectionId = href.split("#")[1];

    if (sectionId === "collections") {
      return pathname.startsWith("/collections") || activeId === "collections";
    }

    return sectionId === activeId;
  };

  const solid = scrolled || open;

  return (
    <>
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-md transition-opacity duration-300 ease-in-out md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ease-in-out ${
          solid
            ? "border-white/10 bg-slate-950/80 backdrop-blur-xl"
            : "border-transparent bg-transparent backdrop-blur-none"
        }`}
      >
        <div className="mx-auto flex h-16 w-[92%] items-center justify-between gap-4">
          <Link href="/" aria-label="Harrum Cloth House" className="flex shrink-0 items-center">
            <Image
              src="/app-logo.png"
              alt="Harrum Cloth House"
              width={1162}
              height={982}
              priority
              className="my-2 h-15 w-auto object-contain"
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(link => {
              const isActive = isLinkActive(link.href);

              if (isCollectionsLink(link.href)) {
                return (
                  <CollectionsDesktopMenu key={link.href} className={desktopItemClass(isActive)} />
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={e => handleSectionClick(e, link.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={desktopItemClass(isActive)}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={SHOP_LINK.href}
              className="hidden items-center justify-center rounded-2xl bg-linear-to-r from-cyan-500 via-blue-500 to-fuchsia-500 px-5 py-2 text-[0.875rem] font-semibold text-white shadow-lg shadow-cyan-950/30 transition hover:opacity-95 active:scale-[0.98] md:inline-flex"
            >
              {SHOP_LINK.label}
            </Link>

            <button
              type="button"
              onClick={() => setOpen(v => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-slate-100 transition hover:bg-white/15 md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-nav"
          inert={!open}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out md:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-y-auto">
            <nav
              aria-label="Mobile"
              className="mx-auto max-h-[calc(100svh-4rem)] w-[92%] pt-1 pb-5"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map(link => {
                  const isActive = isLinkActive(link.href);

                  if (isCollectionsLink(link.href)) {
                    return (
                      <li key={link.href}>
                        <CollectionsMobileMenu
                          isActive={isActive}
                          onNavigate={() => setOpen(false)}
                        />
                      </li>
                    );
                  }
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={e => {
                          handleSectionClick(e, link.href);
                          setOpen(false);
                        }}
                        aria-current={isActive ? "location" : undefined}
                        className={`block rounded-2xl px-4 py-3 text-[0.9375rem] font-medium transition hover:bg-white/10 hover:text-white ${
                          isActive ? "text-white" : "text-slate-200"
                        }`}
                      >
                        <span
                          className={`relative inline-block after:inset-x-0 after:-bottom-1 ${underline(isActive)}`}
                        >
                          {link.label}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
};
