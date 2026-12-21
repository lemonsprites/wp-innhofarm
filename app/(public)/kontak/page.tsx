import type { Metadata } from "next";
import Link from "next/link";
import { LocationMap } from "@/components/location-map";
import { Reveal } from "@/components/motion/reveal";
import { PublicPageHero } from "@/components/public-page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";
import { contactInfo, socialMediaUrls } from "@/lib/content";
import { serializeJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { contactPurposes } from "@/lib/public-info";
import { siteConfig } from "@/lib/site";
import { getPageBySlug } from "@/lib/wp";
import { buildArchiveMetadata } from "@/lib/wp/seo";

const DESCRIPTION =
  "Alamat sekretariat, telepon/WhatsApp, email, dan peta lokasi resmi Yayasan Mitra Innhofarm Nusantara di Kabupaten Ciamis, Jawa Barat.";

const PATH = "/kontak";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Kontak",
  description: DESCRIPTION,
  path: PATH,
});

export default async function KontakPage() {
  const page = await getPageBySlug("kontak");

  const jsonLd = webPageJsonLd({
    type: "ContactPage",
    name: `Kontak — ${siteConfig.name}`,
    description: DESCRIPTION,
    path: PATH,
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Kontak", path: PATH },
    ],
    extra: {
      mainEntity: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
        sameAs: socialMediaUrls,
        email: contactInfo.email,
        telephone: contactInfo.phoneDisplay,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Jl. Utama No. 1, Dusun Citutut, Desa Dewasari, Kec. Cijeungjing",
          addressLocality: "Ciamis",
          addressRegion: "Jawa Barat",
          addressCountry: "ID",
        },
      },
    },
  });

  const whatsappLink = `${contactInfo.whatsappUrl}?text=${encodeURIComponent(
    "Halo Sekretariat Yayasan Mitra Innhofarm Nusantara, saya ingin bertanya.",
  )}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <PublicPageHero
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Kontak" }]}
        eyebrow="Kontak"
        title="Hubungi Sekretariat"
        description={
          page?.excerpt ||
          "Kami terbuka untuk kolaborasi, kunjungan, maupun pertanyaan seputar program dan kegiatan Yayasan Mitra Innhofarm Nusantara."
        }
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={`${contactInfo.emailHref}?subject=${encodeURIComponent(
              "Pertanyaan — Situs Innhofarm",
            )}`}
            className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-2.5 text-sm font-semibold text-stone-900 transition-colors hover:bg-[#fccb88]"
          >
            Kirim Email <span aria-hidden>→</span>
          </a>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Chat WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </PublicPageHero>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex h-full flex-col rounded-sm border border-stone-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
              Email
            </span>
            <h2 className="mt-2 text-base font-semibold tracking-tight text-stone-900">
              Surel resmi
            </h2>
            <p className="mt-2 break-all text-sm leading-6 text-stone-600">
              <a
                href={contactInfo.emailHref}
                className="font-medium text-emerald-700 hover:text-emerald-900"
              >
                {contactInfo.email}
              </a>
            </p>
            <p className="mt-2 text-xs leading-5 text-stone-500">
              Cocok untuk permohonan resmi, data, dan lampiran dokumen.
            </p>
          </div>

          <div className="flex h-full flex-col rounded-sm border border-stone-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
              Telepon / WhatsApp
            </span>
            <h2 className="mt-2 text-base font-semibold tracking-tight text-stone-900">
              {contactInfo.phoneDisplay}
            </h2>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <a
                href={contactInfo.phoneHref}
                className="font-medium text-emerald-700 hover:text-emerald-900"
              >
                Telepon
              </a>
              <a
                href={contactInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-700 hover:text-emerald-900"
              >
                WhatsApp ↗
              </a>
            </p>
            <p className="mt-2 text-xs leading-5 text-stone-500">
              Untuk pertanyaan singkat atau konfirmasi kunjungan.
            </p>
          </div>

          <div className="flex h-full flex-col rounded-sm border border-stone-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
              Sekretariat
            </span>
            <h2 className="mt-2 text-base font-semibold tracking-tight text-stone-900">
              Alamat kantor
            </h2>
            <address className="mt-2 space-y-0.5 text-sm not-italic leading-6 text-stone-600">
              {contactInfo.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={contactInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 w-fit text-sm font-medium text-emerald-700 hover:text-emerald-900"
            >
              Buka Google Maps ↗
            </a>
          </div>
        </div>

        <div className="mt-4 rounded-sm border border-stone-200 border-t-2 border-t-gold bg-stone-50 p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                Media Sosial
              </p>
              <h2 className="mt-1.5 text-base font-semibold tracking-tight text-stone-900">
                Ikuti kabar kegiatan kami
              </h2>
              <p className="mt-1.5 max-w-xl text-sm leading-6 text-stone-600">
                Dokumentasi kegiatan, program, dan informasi terbaru juga
                dibagikan melalui kanal media sosial resmi yayasan.
              </p>
            </div>
            <SocialLinks variant="light" showHandle />
          </div>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeading
            eyebrow="Keperluan"
            title="Hal yang dapat kami bantu"
            description="Sampaikan keperluan Anda melalui kanal resmi agar diteruskan kepada tim yang sesuai."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {contactPurposes.map((purpose, index) => (
              <Reveal
                key={purpose.title}
                delay={index * 0.04}
                className="h-full"
              >
                <div className="h-full rounded-sm border border-stone-200 bg-stone-50 p-5">
                  <span className="text-xs font-semibold tabular-nums text-emerald-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-base font-semibold tracking-tight text-stone-900">
                    {purpose.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {purpose.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <Reveal>
          <LocationMap />
        </Reveal>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-sm border border-stone-200 bg-stone-50 p-5">
            <p className="text-sm font-semibold text-stone-900">
              Sebelum berkunjung
            </p>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Kunjungan ke sekretariat sebaiknya dikonfirmasi terlebih dahulu
              melalui WhatsApp atau email agar tim yang sesuai dapat menerima.
              Untuk permohonan data resmi, gunakan email agar tercatat dengan
              rapi.
            </p>
          </div>

          <div className="rounded-sm border border-stone-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-stone-900">
              Informasi lainnya
            </p>
            <ul className="mt-3 space-y-2 text-sm font-medium text-emerald-700">
              <li>
                <Link href="/informasi-publik" className="hover:text-emerald-900">
                  Pusat Informasi Publik →
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-emerald-900">
                  Pertanyaan Umum (FAQ) →
                </Link>
              </li>
              <li>
                <Link href="/pengaduan" className="hover:text-emerald-900">
                  Pengaduan &amp; Aspirasi →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
