import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { LocationMap } from "@/components/location-map";
import { Reveal } from "@/components/motion/reveal";
import { PillarCards } from "@/components/pillar-cards";
import { serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { getAboutPage } from "@/lib/wp";
import { AboutHero } from "./_components/about-hero";
import { AboutProfile } from "./_components/about-profile";

export const metadata: Metadata = {
  title: "Profil",
  description: siteConfig.description,
  alternates: { canonical: `${siteConfig.url}/profil` },
};

export default async function TentangKamiPage() {
  const page = await getAboutPage();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `Profil — ${siteConfig.name}`,
    description: page?.excerpt || siteConfig.description,
    url: `${siteConfig.url}/profil`,
    about: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <AboutHero page={page} />
      <AboutProfile page={page} />

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Nilai Kami
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              {siteConfig.tagline}
            </h2>
          </Reveal>
          <Reveal className="mt-8" delay={0.05}>
            <PillarCards />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <LocationMap />
        </Reveal>

        <Reveal className="mt-12">
          <CtaBanner
            title="Ingin tahu lebih lanjut atau berkolaborasi?"
            description="Lihat dokumentasi kegiatan kami atau hubungi tim kami untuk informasi lebih lanjut."
            primary={{ href: "/kontak", label: "Hubungi Kami" }}
            secondary={{ href: "/dokumentasi", label: "Lihat Dokumentasi" }}
          />
        </Reveal>
      </section>
    </>
  );
}
