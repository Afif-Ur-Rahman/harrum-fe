"use client";

import * as Popover from "@radix-ui/react-popover";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { NavigationLink } from "@/components/navigation-link";

import { COLLECTION_MENU, getCollectionHref, isMenuGroup } from "../collections/constants";

interface CollapseProps {
  open: boolean;
  id: string;
  children: React.ReactNode;
}

const Collapse = ({ open, id, children }: CollapseProps) => (
  <div
    id={id}
    inert={!open}
    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
    }`}
  >
    <div className="overflow-hidden">{children}</div>
  </div>
);

interface CollectionsAccordionProps {
  className?: string;
  onNavigate: () => void;
}

/* Shared by the desktop popover and the mobile menu */
const CollectionsAccordion = ({ className, onNavigate }: CollectionsAccordionProps) => {
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const linkClass =
    "block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white";

  return (
    <ul className={className}>
      {COLLECTION_MENU.map(item => {
        if (isMenuGroup(item)) {
          const isOpen = openGroup === item.label;
          const panelId = `collections-${item.label.replace(/\s+/g, "-").toLowerCase()}`;

          return (
            <li key={item.label}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenGroup(isOpen ? null : item.label)}
                className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <Collapse open={isOpen} id={panelId}>
                <ul className="ml-4 border-l border-white/10 pl-2">
                  {item.items.map(leaf => (
                    <li key={leaf.slug}>
                      <NavigationLink
                        href={getCollectionHref(leaf.slug)}
                        onClick={onNavigate}
                        className={linkClass}
                      >
                        {leaf.label}
                      </NavigationLink>
                    </li>
                  ))}
                </ul>
              </Collapse>
            </li>
          );
        }

        return (
          <li key={item.slug}>
            <NavigationLink
              href={getCollectionHref(item.slug)}
              onClick={onNavigate}
              className={`${linkClass} text-slate-200`}
            >
              {item.label}
            </NavigationLink>
          </li>
        );
      })}
    </ul>
  );
};

/* ───────────────────────── Desktop ───────────────────────── */

interface CollectionsDesktopMenuProps {
  className: string;
}

export const CollectionsDesktopMenu = ({ className }: CollectionsDesktopMenuProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button type="button" className={className}>
          Collections
          <ChevronDown
            aria-hidden="true"
            className={`ml-1 h-3.5 w-3.5 transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          align="start"
          side="bottom"
          sideOffset={10}
          collisionPadding={16}
          className="z-60 max-h-[calc(100svh-6rem)] w-60 overflow-y-auto rounded-2xl border border-white/10 bg-slate-950/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl outline-none"
        >
          <CollectionsAccordion onNavigate={() => setOpen(false)} />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};

/* ───────────────────────── Mobile ───────────────────────── */

interface CollectionsMobileMenuProps {
  isActive: boolean;
  onNavigate: () => void;
}

export const CollectionsMobileMenu = ({ isActive, onNavigate }: CollectionsMobileMenuProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-collections"
        onClick={() => setOpen(v => !v)}
        className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-[0.9375rem] font-medium transition hover:bg-white/10 hover:text-white ${
          isActive ? "text-white" : "text-slate-200"
        }`}
      >
        Collections
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <Collapse open={open} id="mobile-collections">
        <CollectionsAccordion
          className="ml-4 border-l border-white/10 py-1 pl-2"
          onNavigate={onNavigate}
        />
      </Collapse>
    </>
  );
};
