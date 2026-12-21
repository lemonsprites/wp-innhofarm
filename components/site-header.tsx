import Image from "next/image";
import Link from "next/link";
import { DesktopNav } from "@/components/desktop-nav";
import { MobileNav } from "@/components/mobile-nav";
import { contactInfo } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40">
      {/* Topbar — email, telepon, tautan informasi publik */}
      <div className="hidden bg-emerald-900 text-emerald-50 sm:block">
        <div className="mx-auto flex h-9 w-full max-w-6xl items-center justify-between gap-4 px-4 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <a
              href={contactInfo.emailHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-3.5 w-3.5"
              >
                <rect x="3" y="5" width="18" height="14" rx="1.5" />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m3.5 6.5 8.5 6 8.5-6"
                />
              </svg>
              <span className="max-w-[220px] truncate">
                {contactInfo.email}
              </span>
            </a>
            <a
              href={contactInfo.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-3.5 w-3.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z"
                />
              </svg>
              {contactInfo.phoneDisplay}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/informasi-publik"
              className="font-medium transition-colors hover:text-gold"
            >
              Informasi Publik
            </Link>
            <span aria-hidden className="text-emerald-300/50">
              |
            </span>
            <span className="text-emerald-100/85">
              Kabupaten Ciamis, Jawa Barat
            </span>
          </div>
        </div>
      </div>

      {/* Navbar utama */}
      <div className="border-b border-stone-200/80 bg-stone-50/95 backdrop-blur-md supports-[backdrop-filter]:bg-stone-50/90">
        <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label={`${siteConfig.shortName} — Beranda`}
            className="group flex shrink-0 items-center gap-3 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-sm border border-emerald-100 bg-white shadow-sm transition-colors group-hover:border-emerald-300">
              <Image
                src="/logo-mark.png"
                alt=""
                width={40}
                height={40}
                priority
                className="h-10 w-10 object-contain"
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg font-semibold tracking-tight text-emerald-800">
                {siteConfig.shortName}
              </span>
              <span className="hidden text-[11px] text-stone-500 xl:block">
                {siteConfig.tagline}
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <DesktopNav />
            <Link
              href="/kontak"
              className="hidden rounded-sm bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 lg:inline-flex"
            >
              Hubungi Kami
            </Link>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
