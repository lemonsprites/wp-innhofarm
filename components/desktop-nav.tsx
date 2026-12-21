"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";

/** Kontak ditampilkan sebagai tombol CTA di header, bukan di daftar nav. */
const NAV_ITEMS = siteConfig.nav.filter((item) => item.href !== "/kontak");

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi utama"
      className="hidden items-center gap-0.5 lg:flex"
    >
      {NAV_ITEMS.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "relative rounded-sm px-2.5 py-2 text-[13px] font-semibold text-emerald-800 after:absolute after:inset-x-2.5 after:bottom-0 after:h-0.5 after:bg-gold xl:px-3 xl:text-sm"
                : "rounded-sm px-2.5 py-2 text-[13px] font-medium text-stone-700 transition-colors hover:text-emerald-700 xl:px-3 xl:text-sm"
            }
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
