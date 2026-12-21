import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { aboutContent, contactInfo } from "@/lib/content";
import { siteConfig } from "@/lib/site";

/** Tahun saat ini di-cache agar aman untuk prerender Cache Components. */
async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="mt-auto border-t border-stone-200 bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.35fr_0.9fr_1.05fr_1.1fr] lg:px-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <Image
              src="/logo-innhofarm.png"
              alt={`Logo ${siteConfig.shortName}`}
              width={64}
              height={64}
              className="h-16 w-16 object-contain"
            />
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-tight text-stone-900">
                {siteConfig.name}
              </span>
              <span className="text-xs text-stone-500">{siteConfig.tagline}</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-stone-600">
            {siteConfig.description}
          </p>
          <p className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-sm border border-stone-200 bg-stone-50 px-3 py-1.5 text-[11px] text-stone-600">
            <span className="font-semibold uppercase tracking-wide text-emerald-700">
              {aboutContent.legal.label}
            </span>
            <span>{aboutContent.legal.value}</span>
          </p>
        </div>

        <nav aria-label="Navigasi footer - jelajahi">
          <p className="text-sm font-semibold text-stone-900">Jelajahi</p>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {siteConfig.exploreNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-stone-600 transition-colors hover:text-emerald-700"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Navigasi footer - informasi publik">
          <p className="text-sm font-semibold text-stone-900">Informasi Publik</p>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {siteConfig.publicInfoNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-stone-600 transition-colors hover:text-emerald-700"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold text-stone-900">Kontak Resmi</p>
          <address className="mt-4 space-y-2 text-sm not-italic leading-6 text-stone-600">
            <p>
              {contactInfo.addressLines[0]}
              <br />
              {contactInfo.addressLines[1]}
            </p>
            <p>
              <span className="text-stone-500">Telepon/WA: </span>
              <a
                href={contactInfo.phoneHref}
                className="text-emerald-700 transition-colors hover:text-emerald-900"
              >
                {contactInfo.phoneDisplay}
              </a>
              <span className="text-stone-300"> · </span>
              <a
                href={contactInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 transition-colors hover:text-emerald-900"
              >
                WhatsApp
              </a>
            </p>
            <p>
              <span className="text-stone-500">Email: </span>
              <a
                href={contactInfo.emailHref}
                className="break-all text-emerald-700 transition-colors hover:text-emerald-900"
              >
                {contactInfo.email}
              </a>
            </p>
            <p>
              <a
                href={contactInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 transition-colors hover:text-emerald-900"
              >
                Buka peta lokasi <span aria-hidden>↗</span>
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-stone-200">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-stone-500 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.name}. Hak cipta dilindungi.
          </p>
          <nav
            aria-label="Tautan legal"
            className="flex flex-wrap items-center gap-x-4 gap-y-1"
          >
            <Link
              href="/kebijakan-privasi"
              className="transition-colors hover:text-emerald-700"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="/disclaimer"
              className="transition-colors hover:text-emerald-700"
            >
              Disclaimer
            </Link>
            <Link
              href="/kontak"
              className="transition-colors hover:text-emerald-700"
            >
              Kontak
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <p>Dibangun dengan Next.js</p>
            {/* Tautan admin tersembunyi (ikon gembok kecil) -> /admin -> WP Admin CMS.
                Pakai <a> (bukan <Link>) karena /admin adalah redirect eksternal
                (307) ke WordPress Admin sehingga butuh navigasi penuh. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/admin"
              rel="nofollow"
              aria-label="Masuk ke panel admin WordPress"
              title="Panel Admin WordPress"
              className="inline-flex h-6 w-6 items-center justify-center rounded-sm text-stone-300 transition-colors hover:text-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-3.5 w-3.5"
              >
                <rect x="4.5" y="10.5" width="15" height="9.5" rx="1.5" />
                <path strokeLinecap="round" d="M8 10.5V7.75a4 4 0 0 1 8 0v2.75" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
