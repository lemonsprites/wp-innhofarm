import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { LocationMap } from "@/components/location-map";
import { Reveal } from "@/components/motion/reveal";
import { PillarCards } from "@/components/pillar-cards";
import { SectionHeading } from "@/components/section-heading";
import { serializeJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { socialMediaUrls } from "@/lib/content";
import { organizationIdentity } from "@/lib/public-info";
import { siteConfig } from "@/lib/site";
import { getAboutPage } from "@/lib/wp";
import { buildArchiveMetadata } from "@/lib/wp/seo";
import { AboutHero } from "./_components/about-hero";
import { AboutProfile } from "./_components/about-profile";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Profil",
  description:
    "Profil Yayasan Mitra Innhofarm Nusantara: visi, misi, nilai, identitas resmi, legalitas SK Kemenkumham, dan lokasi sekretariat di Ciamis, Jawa Barat.",
  path: "/profil",
});

export default async function TentangKamiPage() {
  const page = await getAboutPage();

  const jsonLd = webPageJsonLd({
    type: "AboutPage",
    name: `Profil — ${siteConfig.name}`,
    description: page?.excerpt || siteConfig.description,
    path: "/profil",
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Profil", path: "/profil" },
    ],
    extra: {
      about: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
        sameAs: socialMediaUrls,
      },
    },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <AboutHero page={page} />
      <AboutProfile page={page} />

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Identitas Lembaga"
          title="Data resmi singkat"
          description="Informasi dasar mengenai nama, legalitas, kedudukan, dan kontak resmi yayasan."
          action={
            <Link
              href="/informasi-publik"
              className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
            >
              Informasi publik lengkap →
            </Link>
          }
        />

        <dl className="mt-8 grid gap-px overflow-hidden rounded-sm border border-stone-200 bg-stone-200 sm:grid-cols-2 lg:grid-cols-3">
          {organizationIdentity.map((item) => (
            <div key={item.label} className="bg-white p-5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                {item.label}
              </dt>
              <dd className="mt-1.5 break-words text-sm font-medium leading-6 text-stone-900">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-emerald-700">
          <Link href="/program" className="hover:text-emerald-900">
            Program &amp; layanan →
          </Link>
          <Link
            href="/informasi-publik/laporan"
            className="hover:text-emerald-900"
          >
            Laporan &amp; transparansi →
          </Link>
          <Link href="/faq" className="hover:text-emerald-900">
            Pertanyaan umum →
          </Link>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-stone-100">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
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
