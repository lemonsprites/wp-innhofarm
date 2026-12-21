import Image from "next/image";
import Link from "next/link";
import { DesktopNav } from "@/components/desktop-nav";
import { MobileNav } from "@/components/mobile-nav";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-stone-50/85 backdrop-blur-md supports-[backdrop-filter]:bg-stone-50/70">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.shortName} — Beranda`}
          className="group flex items-center gap-3"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-emerald-100 bg-white shadow-sm transition-shadow group-hover:shadow-md">
            <Image
              src="/logo-mark.png"
              alt=""
              width={36}
              height={36}
              priority
              className="h-9 w-9 object-contain"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-semibold tracking-tight text-stone-900">
              {siteConfig.shortName}
            </span>
            <span className="hidden text-[11px] text-stone-500 sm:block">
              {siteConfig.tagline}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <DesktopNav />
          <Link
            href="/kontak"
            className="hidden rounded-sm bg-emerald-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-800 lg:inline-flex"
          >
            Hubungi Kami
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
