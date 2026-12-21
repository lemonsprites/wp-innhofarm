import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { NoteBox } from "@/components/note-box";
import { PublicPageHero } from "@/components/public-page-hero";
import { SectionHeading } from "@/components/section-heading";
import { serializeJsonLd, webPageJsonLd } from "@/lib/json-ld";
import {
  programDetails,
  programSteps,
  publicInfoUpdatedAt,
} from "@/lib/public-info";
import { siteConfig } from "@/lib/site";
import { buildArchiveMetadata } from "@/lib/wp/seo";

const DESCRIPTION =
  "Program dan layanan Yayasan Mitra Innhofarm Nusantara: inovasi pertanian, pemberdayaan masyarakat, ketahanan pangan, dan kolaborasi berkelanjutan di Ciamis, Jawa Barat.";

const PATH = "/program";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Program & Layanan",
  description: DESCRIPTION,
  path: PATH,
});

export default function ProgramPage() {
  const jsonLd = webPageJsonLd({
    name: `Program & Layanan — ${siteConfig.name}`,
    description: DESCRIPTION,
    path: PATH,
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Program & Layanan", path: PATH },
    ],
    extra: {
      about: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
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
          { label: "Program & Layanan" },
        ]}
        eyebrow="Program & Layanan"
        title="Kerja nyata untuk pertanian dan masyarakat"
        description="Kami bekerja bersama petani, masyarakat desa, dan mitra lintas sektor melalui empat fokus program yang saling mendukung — dari inovasi pertanian hingga penguatan ketahanan pangan."
      >
        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600">
          <span className="rounded-sm border border-emerald-200 bg-white px-3 py-1.5 font-medium text-emerald-800">
            4 fokus program
          </span>
          <span className="rounded-sm border border-stone-200 bg-white px-3 py-1.5 font-medium">
            Berbasis kebutuhan warga
          </span>
          <span className="rounded-sm border border-stone-200 bg-white px-3 py-1.5 font-medium">
            Kolaboratif &amp; berkelanjutan
          </span>
          <span className="text-stone-500">
            Diperbarui {publicInfoUpdatedAt}
          </span>
        </div>
      </PublicPageHero>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Cara kami bekerja"
          title="Dari kebutuhan warga, untuk keberlanjutan bersama"
          description="Setiap kegiatan dirancang agar mudah dipahami, melibatkan masyarakat, dan dapat dilanjutkan secara mandiri."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {programSteps.map((step, index) => (
            <Reveal
              key={step.title}
              delay={index * 0.05}
              className="h-full"
            >
              <div className="h-full rounded-sm border border-stone-200 bg-white p-5 shadow-sm">
                <span className="text-xs font-semibold tabular-nums text-emerald-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-base font-semibold tracking-tight text-stone-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeading
            eyebrow="Fokus Program"
            title="Empat program utama"
            description="Rincian berikut merupakan gambaran umum fokus kerja lembaga. Bentuk kegiatan di lapangan menyesuaikan kebutuhan dan kesepakatan bersama."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {programDetails.map((program, index) => (
              <Reveal
                key={program.title}
                delay={index * 0.04}
                className="h-full"
              >
                <article className="flex h-full flex-col rounded-sm border border-stone-200 bg-stone-50 p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold tracking-tight text-stone-900">
                      {program.title}
                    </h3>
                    <span
                      aria-hidden
                      className="shrink-0 text-xs font-semibold tabular-nums text-emerald-700"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-medium leading-6 text-emerald-900">
                    {program.summary}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-stone-600">
                    {program.description}
                  </p>

                  <div className="mt-5 border-t border-stone-200 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
                      Kegiatan
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-stone-700">
                      {program.activities.map((activity) => (
                        <li key={activity} className="flex gap-2.5">
                          <span
                            aria-hidden
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-emerald-600"
                          />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-auto pt-5 text-xs leading-5 text-stone-500">
                    <span className="font-semibold text-stone-600">
                      Penerima manfaat:{" "}
                    </span>
                    {program.beneficiaries}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <NoteBox className="mt-8">
            <p>
              Rincian program di halaman ini bersifat umum dan dapat
              menyesuaikan kebutuhan lapangan, jadwal, serta kesepakatan dengan
              mitra. Untuk informasi kegiatan terbaru, silakan lihat halaman{" "}
              <Link
                href="/berita"
                className="font-medium text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
              >
                Berita
              </Link>{" "}
              dan{" "}
              <Link
                href="/dokumentasi"
                className="font-medium text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
              >
                Dokumentasi
              </Link>
              , atau hubungi sekretariat.
            </p>
          </NoteBox>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Terlibat bersama
            </p>
            <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              Ada gagasan, lahan belajar, atau ingin bermitra?
            </h2>
            <p className="mt-3 text-pretty text-sm leading-6 text-stone-600 sm:text-base">
              Kami terbuka untuk berdiskusi dengan petani, kelompok masyarakat,
              pemerintah, akademisi, pelaku usaha, dan komunitas. Sampaikan
              kebutuhan atau usulan Anda melalui kanal resmi.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-emerald-700">
              <Link href="/kontak" className="hover:text-emerald-900">
                Hubungi sekretariat →
              </Link>
              <Link href="/faq" className="hover:text-emerald-900">
                Baca pertanyaan umum →
              </Link>
              <Link
                href="/informasi-publik"
                className="hover:text-emerald-900"
              >
                Informasi publik →
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <CtaBanner
              title="Mari berkolaborasi untuk pertanian yang berkelanjutan"
              description="Terbuka untuk kolaborasi program, kunjungan lapangan, dan kemitraan lintas sektor."
              primary={{ href: "/kontak", label: "Hubungi Kami" }}
              secondary={{ href: "/dokumentasi", label: "Lihat Dokumentasi" }}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
