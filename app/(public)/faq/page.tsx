import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { NoteBox } from "@/components/note-box";
import { PublicPageHero } from "@/components/public-page-hero";
import { serializeJsonLd, webPageJsonLd } from "@/lib/json-ld";
import {
  faqCategories,
  faqItems,
  publicInfoUpdatedAt,
} from "@/lib/public-info";
import { siteConfig } from "@/lib/site";
import { buildArchiveMetadata } from "@/lib/wp/seo";

const DESCRIPTION =
  "Pertanyaan umum (FAQ) seputar Yayasan Mitra Innhofarm Nusantara: legalitas, program, kolaborasi, donasi, permohonan data, pengaduan, dan privasi.";

const PATH = "/faq";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Pertanyaan Umum (FAQ)",
  description: DESCRIPTION,
  path: PATH,
});

export default function FaqPage() {
  const jsonLd = webPageJsonLd({
    type: "FAQPage",
    name: `Pertanyaan Umum (FAQ) — ${siteConfig.name}`,
    description: DESCRIPTION,
    path: PATH,
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Pertanyaan Umum (FAQ)", path: PATH },
    ],
    extra: {
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <PublicPageHero
        crumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pertanyaan Umum (FAQ)" },
        ]}
        eyebrow="Tanya Jawab"
        title="Pertanyaan umum"
        description="Jawaban singkat atas pertanyaan yang sering diajukan tentang yayasan, program, kolaborasi, dan layanan kami."
      >
        <p className="text-xs text-stone-500">
          Terakhir diperbarui: {publicInfoUpdatedAt}
        </p>
      </PublicPageHero>

      <section className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="space-y-10">
          {faqCategories.map((category) => (
            <div key={category}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                {category}
              </h2>
              <div className="mt-4 space-y-3">
                {faqItems
                  .filter((item) => item.category === category)
                  .map((item, index) => (
                    <Reveal key={item.question} delay={index * 0.03}>
                      <details className="group rounded-sm border border-stone-200 bg-white shadow-sm open:border-emerald-200">
                        <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-left text-sm font-semibold leading-6 text-stone-900 [&::-webkit-details-marker]:hidden">
                          <span>{item.question}</span>
                          <svg
                            aria-hidden
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 transition-transform group-open:rotate-180"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="m6 9 6 6 6-6"
                            />
                          </svg>
                        </summary>
                        <div className="border-t border-stone-100 px-5 py-4 text-sm leading-7 text-stone-600">
                          {item.answer}
                        </div>
                      </details>
                    </Reveal>
                  ))}
              </div>
            </div>
          ))}
        </div>

        <NoteBox className="mt-10" title="Catatan">
          <p>
            Jawaban di atas bersifat umum dan dapat diperbarui sewaktu-waktu.
            Untuk informasi yang bersifat khusus atau permintaan resmi, silakan
            hubungi sekretariat melalui halaman{" "}
            <Link
              href="/kontak"
              className="font-medium text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
            >
              Kontak
            </Link>
            . Lihat juga{" "}
            <Link
              href="/informasi-publik"
              className="font-medium text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
            >
              Pusat Informasi Publik
            </Link>{" "}
            dan{" "}
            <Link
              href="/pengaduan"
              className="font-medium text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
            >
              Pengaduan &amp; Aspirasi
            </Link>
            .
          </p>
        </NoteBox>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
        <Reveal>
          <CtaBanner
            title="Belum menemukan jawaban yang Anda cari?"
            description="Sampaikan pertanyaan Anda kepada sekretariat atau ajukan permohonan informasi secara resmi."
            primary={{ href: "/kontak", label: "Hubungi Kami" }}
            secondary={{
              href: "/informasi-publik",
              label: "Pusat Informasi Publik",
            }}
          />
        </Reveal>
      </section>
    </>
  );
}
