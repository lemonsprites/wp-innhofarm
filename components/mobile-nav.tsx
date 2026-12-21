"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/lib/site";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Tautan tata kelola yang tidak tampil di navigasi utama. */
const SECONDARY_ITEMS = siteConfig.publicInfoNav;

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="relative lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="flex h-10 w-10 items-center justify-center rounded-sm border border-stone-200 bg-white text-stone-700 transition-colors hover:border-emerald-300 hover:text-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
      >
        <span className="sr-only">Menu navigasi</span>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="h-5 w-5"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.nav
            key="mobile-nav"
            id="mobile-nav"
            aria-label="Navigasi seluler"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute right-0 top-12 z-50 flex max-h-[calc(100dvh-5rem)] w-64 flex-col gap-1 overflow-y-auto rounded-sm border border-stone-200 bg-white p-2 shadow-md"
          >
            {siteConfig.nav.map((item) => {
              const children = "children" in item ? item.children : undefined;

              if (children) {
                const groupActive = children.some((child) =>
                  isActive(pathname, child.href),
                );
                return (
                  <div key={item.href} className="rounded-sm">
                    <p
                      className={`px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                        groupActive ? "text-emerald-700" : "text-stone-400"
                      }`}
                    >
                      {item.label}
                    </p>
                    <div className="grid gap-0.5">
                      {children.map((child) => {
                        const active = isActive(pathname, child.href);
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpen(false)}
                            aria-current={active ? "page" : undefined}
                            className={
                              active
                                ? "block rounded-sm bg-emerald-50 px-3 py-2 pl-5 text-sm font-semibold text-emerald-800"
                                : "block rounded-sm px-3 py-2 pl-5 text-sm font-medium text-stone-700 transition-colors hover:bg-emerald-50 hover:text-emerald-800"
                            }
                          >
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "flex items-center justify-between gap-2 rounded-sm bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800"
                      : "flex items-center justify-between gap-2 rounded-sm px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-emerald-50 hover:text-emerald-800"
                  }
                >
                  <span>{item.label}</span>
                  {"badge" in item && item.badge ? (
                    <span className="rounded-sm bg-gold px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-stone-900">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}

            <div className="mt-2 border-t border-stone-200 pt-2">
              <p className="px-3 pb-1 pt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-400">
                Tata kelola
              </p>
              {SECONDARY_ITEMS.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={
                      active
                        ? "block rounded-sm bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800"
                        : "block rounded-sm px-3 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-emerald-50 hover:text-emerald-800"
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
