import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { PublicPageHero } from "@/components/public-page-hero";
import { SectionHeading } from "@/components/section-heading";
import { socialMediaUrls } from "@/lib/content";
import { serializeJsonLd, webPageJsonLd } from "@/lib/json-ld";
import {
  kontribusiPreviews,
  kontribusiReadiness,
  publicInfoUpdatedAt,
} from "@/lib/public-info";
import { siteConfig } from "@/lib/site";
import { buildArchiveMetadata } from "@/lib/wp/seo";

const DESCRIPTION =
  "Fitur Kontribusi Yayasan Mitra Innhofarm Nusantara sedang dikembangkan. Halaman ini akan menjadi kanal resmi kontribusi untuk mendukung program pertanian, pemberdayaan masyarakat, dan ketahanan pangan.";

const PATH = "/kontribusi";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Fitur Kontribusi",
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "fitur kontribusi",
    "kontribusi",
    "dukungan program",
    "Yayasan Mitra Innhofarm Nusantara",
    "pemberdayaan masyarakat",
    "ketahanan pangan",
  ],
});

const HOW_IT_WORKS = [
  {
    title: "Pilih program",
    description:
      "Setiap program akan memiliki tujuan, kebutuhan dana, dan penerima manfaat yang jelas.",
  },
  {
    title: "Salurkan kontribusi",
    description:
      "Kontribusi disalurkan melalui kanal resmi yang akan diumumkan saat fitur diluncurkan.",
  },
  {
    title: "Pantau laporan",
    description:
      "Penggunaan dana dan perkembangan program akan dilaporkan secara berkala.",
  },
  {
    title: "Rasakan dampak",
    description:
      "Bersama masyarakat, dukungan Anda membantu program berjalan berkelanjutan.",
  },
];

export default function KontribusiPage() {
  const jsonLd = webPageJsonLd({
    name: `Fitur Kontribusi — ${siteConfig.name}`,
    description: DESCRIPTION,
    path: PATH,
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Fitur Kontribusi", path: PATH },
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

      <PublicPageHero
        crumbs={[
          { label: "Beranda", href: "/" },
          { label: "Fitur Kontribusi" },
        ]}
        eyebrow="Fitur Kontribusi"
        title="Fitur kontribusi segera hadir"
        description="Kami sedang menyiapkan fitur kontribusi yang transparan untuk mendukung program pertanian, pemberdayaan masyarakat, dan ketahanan pangan bersama masyarakat."
        imageSrc="/images/kegiatan-tim.jpg"
      >
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="inline-flex items-center gap-2 rounded-sm border border-gold/60 bg-gold/15 px-3 py-1.5 font-semibold uppercase tracking-[0.14em] text-gold">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
            Segera Hadir
          </span>
          <span className="rounded-sm border border-white/25 bg-white/10 px-3 py-1.5 font-medium text-emerald-50">
            Sedang dikembangkan
          </span>
          <span className="text-emerald-100/75">
            Diperbarui {publicInfoUpdatedAt}
          </span>
        </div>
      </PublicPageHero>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow="Yang sedang kami siapkan"
              title="Kanal kontribusi yang jelas dan dapat dipertanggungjawabkan"
              description="Fitur kontribusi akan menjadi kanal resmi bagi masyarakat yang ingin mendukung program yayasan. Sebelum diluncurkan, kami menyiapkan empat hal utama berikut."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {kontribusiReadiness.map((item, index) => (
                <div
                  key={item.title}
                  className="h-full rounded-sm border border-stone-200 border-t-2 border-t-gold bg-white p-5 shadow-sm"
                >
                  <span className="text-xs font-semibold tabular-nums text-emerald-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-base font-semibold tracking-tight text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-sm border border-stone-200 bg-stone-100 p-6 shadow-sm sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Status fitur
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900">
                Dalam pengembangan
              </h2>
              <p className="mt-3 text-sm leading-6 text-stone-700">
                Fitur kontribusi belum menerima kontribusi, donasi, atau
                pembayaran apa pun. Kami akan mengumumkan kanal resmi melalui
                situs ini dan media komunikasi yayasan begitu siap digunakan.
              </p>

              <ul className="mt-6 space-y-3 border-t border-stone-200 pt-6 text-sm leading-6 text-stone-700">
                <li className="flex gap-2.5">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-emerald-700" />
                  <span>
                    Belum ada nomor rekening atau tautan pembayaran yang aktif.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-emerald-700" />
                  <span>
                    Waspadai pihak yang mengatasnamakan yayasan untuk meminta
                    transfer ke rekening pribadi.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-emerald-700" />
                  <span>
                    Ingin terlibat lebih awal? Hubungi sekretariat melalui
                    halaman{" "}
                    <Link
                      href="/kontak"
                      className="font-semibold text-emerald-700 underline-offset-2 hover:underline"
                    >
                      Kontak
                    </Link>
                    .
                  </span>
                </li>
              </ul>

              <Link
                href="/kontak"
                className="mt-6 inline-flex items-center gap-2 rounded-sm bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
              >
                Hubungi Sekretariat <span aria-hidden>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Rencana Program"
            title="Program yang akan didukung"
            description="Pratinjau program yang sedang disiapkan untuk fitur kontribusi. Target dana dan laporan akan diumumkan saat peluncuran."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {kontribusiPreviews.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-stone-200 bg-stone-50 shadow-sm">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-sm bg-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-stone-900">
                      Segera Hadir
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                      {item.category}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-stone-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-stone-600">
                      {item.description}
                    </p>

                    <div className="mt-5 border-t border-stone-200 pt-4">
                      <div className="flex items-center justify-between gap-3 text-[11px] font-medium uppercase tracking-wide text-stone-500">
                        <span>Progres dukungan</span>
                        <span>Segera diumumkan</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-sm bg-stone-200">
                        <div className="h-full w-0 bg-emerald-700" />
                      </div>
                    </div>

                    <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-sm border border-stone-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-stone-600">
                      Segera Hadir
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Cara Kerja"
          title="Bagaimana fitur kontribusi akan bekerja"
          description="Empat langkah sederhana agar masyarakat mudah memahami ke mana kontribusi disalurkan."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((step, index) => (
            <div
              key={step.title}
              className="h-full rounded-sm border border-stone-200 border-t-2 border-t-gold bg-white p-5 shadow-sm"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-emerald-700 text-xs font-semibold text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-base font-semibold tracking-tight text-stone-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
        <Reveal>
          <CtaBanner
            title="Ingin terlibat lebih awal?"
            description="Sampaikan minat kontribusi, usulan program, atau pertanyaan seputar rencana fitur kontribusi kepada sekretariat."
            primary={{ href: "/kontak", label: "Hubungi Kami" }}
            secondary={{ href: "/program", label: "Lihat Program" }}
            imageSrc="/images/kegiatan-produk.jpg"
          />
        </Reveal>
      </section>
    </>
  );
}
