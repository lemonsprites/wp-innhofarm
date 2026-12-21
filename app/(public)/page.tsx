import type { Metadata } from "next";
import Link from "next/link";
import { AdBanner } from "@/components/ads/ad-banner";
import { Reveal } from "@/components/motion/reveal";
import { contactInfo } from "@/lib/content";
import { serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { HomeAbout } from "./_components/home-about";
import { HomeCta } from "./_components/home-cta";
import { HomeDokumentasi } from "./_components/home-dokumentasi";
import { HomeGallery } from "./_components/home-gallery";
import { HomeHero } from "./_components/home-hero";
import { HomeLatestPosts } from "./_components/home-latest-posts";
import { HomePrograms } from "./_components/home-programs";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} — ${siteConfig.tagline}` },
  description: siteConfig.description,
};

export default function HomePage() {
  const phone = contactInfo.phoneHref.replace(/^tel:/, "");
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/logo-innhofarm.png`,
      width: 288,
      height: 288,
    },
    email: contactInfo.email,
    telephone: phone,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Jl. Utama No. 1, Dusun Citutut, Desa Dewasari, Kec. Cijeungjing",
      addressLocality: "Ciamis",
      addressRegion: "Jawa Barat",
      addressCountry: "ID",
    },
    location: {
      "@type": "Place",
      name: `Sekretariat ${siteConfig.name}`,
      geo: {
        "@type": "GeoCoordinates",
        latitude: contactInfo.coordinates.lat,
        longitude: contactInfo.coordinates.lng,
      },
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: phone,
      email: contactInfo.email,
      availableLanguage: ["id"],
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    inLanguage: "id-ID",
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }}
      />

      <HomeHero />
      <HomeAbout />
      <HomePrograms />

      <AdBanner
        slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_BERANDA}
        className="mx-auto w-full max-w-6xl px-4 pt-12 sm:px-6 lg:px-8"
        minHeightClass="min-h-[120px]"
      />

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Berita terbaru
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              Kabar &amp; gagasan dari lapangan
            </h2>
          </div>
          <Link
            href="/berita"
            className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
          >
            Semua berita →
          </Link>
        </Reveal>

        <div className="mt-8">
          <HomeLatestPosts />
        </div>
      </section>

      <HomeDokumentasi />
      <HomeGallery />
      <HomeCta />
    </>
  );
}
