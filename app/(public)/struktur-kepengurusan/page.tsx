import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { NoteBox } from "@/components/note-box";
import { aboutContent, managementPrinciples } from "@/lib/content";
import { serializeJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { OrgChart } from "./_components/org-chart";

const DESCRIPTION =
  "Struktur organisasi dan pembagian peran Dewan Pembina, Dewan Pengawas, Pengurus Harian, serta Bidang di Yayasan Mitra Innhofarm Nusantara.";

export const metadata: Metadata = {
  title: "Struktur Kepengurusan",
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}/struktur-kepengurusan` },
};

export default function StrukturKepengurusanPage() {
  const jsonLd = webPageJsonLd({
    name: `Struktur Kepengurusan — ${siteConfig.name}`,
    description: DESCRIPTION,
    path: "/struktur-kepengurusan",
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Profil", path: "/profil" },
      { name: "Struktur Kepengurusan", path: "/struktur-kepengurusan" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <section className="border-b border-stone-200 bg-stone-50">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
              <Link href="/" className="transition-colors hover:text-emerald-700">
                Beranda
              </Link>
              <span aria-hidden className="mx-2">
                /
              </span>
              <Link
                href="/profil"
                className="transition-colors hover:text-emerald-700"
              >
                Profil
              </Link>
              <span aria-hidden className="mx-2">
                /
              </span>
              <span className="text-stone-700">Struktur Kepengurusan</span>
            </nav>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Organisasi
            </p>
            <h1 className="mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Struktur Kepengurusan
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-sm leading-7 text-stone-600 sm:text-base">
              Susunan organisasi Yayasan Mitra Innhofarm Nusantara dirancang agar
              tata kelola, pengawasan, dan pelaksanaan program berjalan kolegial,
              transparan, dan akuntabel.
            </p>
            <p className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-sm border border-emerald-200 bg-white px-4 py-2 text-xs text-stone-600 shadow-sm">
              <span className="font-semibold uppercase tracking-wide text-emerald-700">
                {aboutContent.legal.label}
              </span>
              <span>{aboutContent.legal.value}</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Bagan Organisasi
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            Peran &amp; tanggung jawab
          </h2>
        </Reveal>

        <div className="mt-10">
          <OrgChart />
        </div>

        <NoteBox className="mt-10" title="Catatan">
          <p>
            Bagan ini menekankan peran dan fungsi masing-masing organ. Nama
            pengurus, pembina, dan pengawas akan ditampilkan setelah data resmi
            diperbarui dan mendapatkan persetujuan dari pihak terkait.
          </p>
        </NoteBox>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Prinsip Tata Kelola
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              Cara kami bekerja
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {managementPrinciples.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.06} className="h-full">
                <div className="h-full rounded-sm border border-stone-200 bg-stone-50 p-5 shadow-sm">
                  <span className="text-xs font-semibold tabular-nums text-emerald-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-base font-semibold tracking-tight text-stone-900">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-stone-600">
                    {principle.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <CtaBanner
            title="Ingin berkoordinasi dengan pengurus?"
            description="Kunjungi sekretariat kami atau hubungi tim untuk keperluan kolaborasi, kunjungan, dan kemitraan program."
            primary={{ href: "/kontak", label: "Hubungi Kami" }}
            secondary={{ href: "/profil", label: "Lihat Profil" }}
          />
        </Reveal>
      </section>
    </>
  );
}
