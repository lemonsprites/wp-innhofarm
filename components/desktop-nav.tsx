"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/site";

/** Kontak ditampilkan sebagai tombol CTA di header, bukan di daftar nav. */
const NAV_ITEMS = siteConfig.nav.filter((item) => item.href !== "/kontak");

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNav() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenDropdown(null);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Navigasi utama"
      className="hidden items-center gap-0.5 lg:flex"
    >
      {NAV_ITEMS.map((item) => {
        const children = "children" in item ? item.children : undefined;
        const active = children
          ? children.some((child) => isActive(pathname, child.href))
          : isActive(pathname, item.href);

        const baseClass = active
          ? "relative rounded-sm px-2.5 py-2 text-[13px] font-semibold text-emerald-800 after:absolute after:inset-x-2.5 after:bottom-0 after:h-0.5 after:bg-gold xl:px-3 xl:text-sm"
          : "rounded-sm px-2.5 py-2 text-[13px] font-medium text-stone-700 transition-colors hover:text-emerald-700 xl:px-3 xl:text-sm";

        if (children) {
          const isOpen = openDropdown === item.href;
          const menuId = `nav-menu-${item.href.replace(/[^a-z0-9]+/gi, "-")}`;

          return (
            <div key={item.href} className="relative">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={menuId}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown((current) =>
                    current === item.href ? null : item.href,
                  )
                }
                className={`inline-flex items-center gap-1 ${baseClass}`}
              >
                {item.label}
                <svg
                  aria-hidden
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {isOpen ? (
                <div id={menuId} className="absolute left-0 top-full z-50 pt-2">
                  <div className="w-72 rounded-sm border border-stone-200 bg-white p-2 shadow-md">
                    {children.map((child) => {
                      const childActive = isActive(pathname, child.href);
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setOpenDropdown(null)}
                          aria-current={childActive ? "page" : undefined}
                          className={
                            childActive
                              ? "block rounded-sm bg-emerald-50 px-3 py-2.5"
                              : "block rounded-sm px-3 py-2.5 transition-colors hover:bg-emerald-50"
                          }
                        >
                          <span
                            className={`block text-sm font-semibold ${
                              childActive
                                ? "text-emerald-800"
                                : "text-stone-800"
                            }`}
                          >
                            {child.label}
                          </span>
                          {child.description ? (
                            <span className="mt-0.5 block text-xs leading-5 text-stone-500">
                              {child.description}
                            </span>
                          ) : null}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpenDropdown(null)}
            aria-current={active ? "page" : undefined}
            className={baseClass}
          >
            {item.label}
            {"badge" in item && item.badge ? (
              <span className="ml-1.5 inline-flex rounded-sm bg-gold px-1.5 py-0.5 align-middle text-[9px] font-bold uppercase tracking-wide text-stone-900">
                {item.badge}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
