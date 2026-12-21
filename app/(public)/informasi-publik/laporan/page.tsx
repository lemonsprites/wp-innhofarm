import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { NoteBox } from "@/components/note-box";
import { PublicPageHero } from "@/components/public-page-hero";
import { SectionHeading } from "@/components/section-heading";
import { managementPrinciples } from "@/lib/content";
import { serializeJsonLd, webPageJsonLd } from "@/lib/json-ld";
import {
  accountabilityAreas,
  publicInfoUpdatedAt,
  reportStatuses,
  type ReportStatus,
} from "@/lib/public-info";
import { siteConfig } from "@/lib/site";
import { buildArchiveMetadata } from "@/lib/wp/seo";

const DESCRIPTION =
  "Laporan dan transparansi Yayasan Mitra Innhofarm Nusantara: prinsip tata kelola, area pertanggungjawaban, dan status laporan program serta keuangan.";

const PATH = "/informasi-publik/laporan";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Laporan & Transparansi",
  description: DESCRIPTION,
  path: PATH,
});

function ReportStatusBadge({ status }: { status: ReportStatus }) {
  const tone =
    status === "Dipublikasikan"
      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : status === "Dalam penyusunan"
        ? "border-amber-200 bg-amber-50 text-amber-900"
        : "border-stone-300 bg-stone-100 text-stone-700";

  return (
    <span
      className={`inline-flex w-fit items-center rounded-sm border px-2.5 py-1 text-[11px] font-medium ${tone}`}
    >
      {status}
    </span>
  );
}

export default function LaporanTransparansiPage() {
  const jsonLd = webPageJsonLd({
    name: `Laporan & Transparansi — ${siteConfig.name}`,
    description: DESCRIPTION,
    path: PATH,
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Informasi Publik", path: "/informasi-publik" },
      { name: "Laporan & Transparansi", path: PATH },
    ],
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
          { label: "Informasi Publik", href: "/informasi-publik" },
          { label: "Laporan & Transparansi" },
        ]}
        eyebrow="Informasi Publik"
        title="Laporan & Transparansi"
        description="Bagaimana yayasan mempertanggungjawabkan program dan keuangannya kepada organ yayasan, mitra, dan masyarakat."
      >
        <p className="text-xs text-stone-500">
          Terakhir diperbarui: {publicInfoUpdatedAt}
        </p>
      </PublicPageHero>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Prinsip Tata Kelola"
          title="Cara kami menjaga amanah"
          description="Tiga prinsip yang menjadi pedoman pengelolaan yayasan."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {managementPrinciples.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 0.05} className="h-full">
              <div className="h-full rounded-sm border border-stone-200 bg-white p-5 shadow-sm">
                <span className="text-xs font-semibold tabular-nums text-emerald-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-base font-semibold tracking-tight text-stone-900">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {principle.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeading
            eyebrow="Area Pertanggungjawaban"
            title="Apa yang kami laporkan"
            description="Empat area utama yang menjadi fokus pertanggungjawaban pengurus kepada organ yayasan dan publik."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {accountabilityAreas.map((area, index) => (
              <Reveal key={area.title} delay={index * 0.04} className="h-full">
                <div className="h-full rounded-sm border border-stone-200 bg-stone-50 p-5">
                  <span className="text-xs font-semibold tabular-nums text-emerald-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-base font-semibold tracking-tight text-stone-900">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {area.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Status Laporan"
          title="Kondisi laporan saat ini"
          description="Kami menyampaikan status apa adanya agar publik mengetahui dokumen mana yang sudah tersedia dan mana yang masih diproses."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {reportStatuses.map((item) => (
            <div
              key={item.title}
              className="flex h-full flex-col rounded-sm border border-stone-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-base font-semibold tracking-tight text-stone-900">
                  {item.title}
                </h3>
                <ReportStatusBadge status={item.status} />
              </div>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {item.description}
              </p>
              {item.href ? (
                <Link
                  href={item.href}
                  className="mt-3 inline-flex w-fit text-sm font-medium text-emerald-700 hover:text-emerald-900"
                >
                  Buka halaman terkait →
                </Link>
              ) : null}
            </div>
          ))}
        </div>

        <NoteBox className="mt-6" title="Catatan Transparansi">
          <p>
            Status di atas disusun dari informasi yang tersedia saat ini dan
            akan diperbarui secara berkala. Laporan lengkap akan dipublikasikan
            setelah ditetapkan oleh pengurus. Kami tidak mencantumkan angka
            capaian atau rincian keuangan sebelum diverifikasi agar tidak
            menyesatkan publik.
          </p>
          <p>
            Permintaan data resmi dapat diajukan melalui sekretariat. Lihat{" "}
            <Link
              href="/informasi-publik#dokumen-publik"
              className="font-medium text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
            >
              daftar dokumen publik
            </Link>{" "}
            untuk status ketersediaan dokumen lainnya.
          </p>
        </NoteBox>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
        <Reveal>
          <CtaBanner
            title="Butuh klarifikasi atau data lebih lanjut?"
            description="Sampaikan permohonan informasi resmi melalui sekretariat agar dapat dicatat dan ditindaklanjuti."
            primary={{ href: "/kontak", label: "Hubungi Sekretariat" }}
            secondary={{
              href: "/informasi-publik",
              label: "Kembali ke Informasi Publik",
            }}
          />
        </Reveal>
      </section>
    </>
  );
}
