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
                ? "rounded-sm bg-emerald-50 px-3 py-2 text-[13px] font-medium text-emerald-800 xl:px-3.5 xl:text-sm"
                : "rounded-sm px-3 py-2 text-[13px] font-medium text-stone-600 transition-colors hover:bg-emerald-50 hover:text-emerald-800 xl:px-3.5 xl:text-sm"
            }
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
