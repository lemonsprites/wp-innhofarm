import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { SocialLinks } from "@/components/social-links";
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
    <footer className="mt-auto border-t-4 border-dotted border-gold/70 bg-emerald-950 text-emerald-50">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.35fr_0.9fr_1.05fr_1.1fr] lg:px-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            <span className="rounded-sm bg-white p-1.5">
              <Image
                src="/logo-innhofarm.png"
                alt={`Logo ${siteConfig.shortName}`}
                width={56}
                height={56}
                className="h-14 w-14 object-contain"
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-base font-semibold tracking-tight text-white">
                {siteConfig.name}
              </span>
              <span className="text-xs text-emerald-200">{siteConfig.tagline}</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-emerald-100/80">
            {siteConfig.description}
          </p>
          <p className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-sm border border-emerald-800 bg-emerald-900/60 px-3 py-1.5 text-[11px] text-emerald-100">
            <span className="font-semibold uppercase tracking-wide text-gold">
              {aboutContent.legal.label}
            </span>
            <span>{aboutContent.legal.value}</span>
          </p>
          <div className="mt-6">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              Media Sosial
            </p>
            <SocialLinks variant="footer" className="mt-3" />
          </div>
        </div>

        <nav aria-label="Navigasi footer - jelajahi">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-gold">
            Jelajahi
          </p>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {siteConfig.exploreNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-emerald-100/80 transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Navigasi footer - informasi publik">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-gold">
            Informasi Publik
          </p>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {siteConfig.publicInfoNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-emerald-100/80 transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-gold">
            Kontak Resmi
          </p>
          <address className="mt-4 space-y-2 text-sm not-italic leading-6 text-emerald-100/80">
            <p>
              {contactInfo.addressLines[0]}
              <br />
              {contactInfo.addressLines[1]}
            </p>
            <p>
              <span className="text-emerald-300/70">Telepon/WA: </span>
              <a
                href={contactInfo.phoneHref}
                className="text-emerald-100 transition-colors hover:text-gold"
              >
                {contactInfo.phoneDisplay}
              </a>
              <span className="text-emerald-700"> · </span>
              <a
                href={contactInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-100 transition-colors hover:text-gold"
              >
                WhatsApp
              </a>
            </p>
            <p>
              <span className="text-emerald-300/70">Email: </span>
              <a
                href={contactInfo.emailHref}
                className="break-all text-emerald-100 transition-colors hover:text-gold"
              >
                {contactInfo.email}
              </a>
            </p>
            <p>
              <a
                href={contactInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-100 transition-colors hover:text-gold"
              >
                Buka peta lokasi <span aria-hidden>↗</span>
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-emerald-900 bg-[#081f15]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-emerald-200/70 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.name}. Hak cipta dilindungi.
          </p>
          <nav
            aria-label="Tautan legal"
            className="flex flex-wrap items-center gap-x-4 gap-y-1"
          >
            <Link
              href="/kebijakan-privasi"
              className="transition-colors hover:text-gold"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="/disclaimer"
              className="transition-colors hover:text-gold"
            >
              Disclaimer
            </Link>
            <Link
              href="/kontak"
              className="transition-colors hover:text-gold"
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
              className="inline-flex h-6 w-6 items-center justify-center rounded-sm text-emerald-800 transition-colors hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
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
