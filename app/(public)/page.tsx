import type { Metadata } from "next";
import Link from "next/link";
import { AdBanner } from "@/components/ads/ad-banner";
import { SectionHeading } from "@/components/section-heading";
import { contactInfo, socialMediaUrls } from "@/lib/content";
import { serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { HomeAbout } from "./_components/home-about";
import { HomeAgenda } from "./_components/home-agenda";
import { HomeCta } from "./_components/home-cta";
import { HomeKontribusi } from "./_components/home-kontribusi";
import { HomeDokumentasi } from "./_components/home-dokumentasi";
import { HomeGallery } from "./_components/home-gallery";
import { HomeHero } from "./_components/home-hero";
import { HomeLatestPosts } from "./_components/home-latest-posts";
import { HomePrograms } from "./_components/home-programs";
import { HomePublicInfo } from "./_components/home-public-info";

const HOME_TITLE = siteConfig.seoTitle;
const HOME_IMAGE_URL = new URL(siteConfig.ogImage.path, siteConfig.url).toString();

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: siteConfig.description,
  keywords: [
    "Yayasan Mitra Innhofarm Nusantara",
    "Innhofarm",
    "yayasan pertanian Ciamis",
    "pertanian berkelanjutan",
    "pemberdayaan masyarakat",
    "ketahanan pangan",
    "inovasi pertanian",
    "Ciamis",
    "Jawa Barat",
  ],
  alternates: { canonical: siteConfig.url },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: HOME_TITLE,
    description: siteConfig.description,
    images: [
      {
        url: HOME_IMAGE_URL,
        secureUrl: HOME_IMAGE_URL,
        width: siteConfig.ogImage.width,
        height: siteConfig.ogImage.height,
        alt: siteConfig.ogImage.alt,
        type: siteConfig.ogImage.type,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: siteConfig.description,
    images: [
      {
        url: HOME_IMAGE_URL,
        alt: siteConfig.ogImage.alt,
      },
    ],
  },
};

export default function HomePage() {
  const phone = contactInfo.phoneHref.replace(/^tel:/, "");
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    url: siteConfig.url,
    sameAs: socialMediaUrls,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/logo-innhofarm.png`,
      width: 288,
      height: 288,
    },
    email: contactInfo.email,
    telephone: phone,
    knowsAbout: [
      "Inovasi pertanian",
      "Pemberdayaan masyarakat",
      "Ketahanan pangan",
      "Kolaborasi lintas sektor",
    ],
    areaServed: [
      { "@type": "AdministrativeArea", name: "Kabupaten Ciamis" },
      { "@type": "AdministrativeArea", name: "Jawa Barat" },
      { "@type": "Country", name: "Indonesia" },
    ],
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
      <HomeAgenda />
      <HomePublicInfo />
      <HomeKontribusi />

      <AdBanner
        slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_BERANDA}
        className="mx-auto w-full max-w-6xl px-4 pt-12 sm:px-6 lg:px-8"
        minHeightClass="min-h-[120px]"
      />

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Berita Terbaru"
          title="Kabar & gagasan dari lapangan"
          description="Catatan kegiatan, program, dan kabar terbaru dari Yayasan Mitra Innhofarm Nusantara."
          action={
            <Link
              href="/berita"
              className="text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
            >
              Semua berita →
            </Link>
          }
        />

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
