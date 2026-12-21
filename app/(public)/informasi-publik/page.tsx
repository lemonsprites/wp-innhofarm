import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { PublicPageHero } from "@/components/public-page-hero";
import { SectionHeading } from "@/components/section-heading";
import { contactInfo } from "@/lib/content";
import { serializeJsonLd, webPageJsonLd } from "@/lib/json-ld";
import {
  informationRequestSteps,
  organizationIdentity,
  publicDocuments,
  publicInfoUpdatedAt,
  type PublicDocumentStatus,
} from "@/lib/public-info";
import { siteConfig } from "@/lib/site";
import { buildArchiveMetadata } from "@/lib/wp/seo";

const DESCRIPTION =
  "Pusat informasi publik Yayasan Mitra Innhofarm Nusantara: identitas dan legalitas lembaga, daftar dokumen publik, serta prosedur permintaan informasi.";

const PATH = "/informasi-publik";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Informasi Publik",
  description: DESCRIPTION,
  path: PATH,
});

const INFO_LINKS: Array<{
  href: string;
  title: string;
  description: string;
  meta: string;
}> = [
  {
    href: "/program",
    title: "Program & Layanan",
    description:
      "Empat fokus kerja dan cara kami merancang serta mendampingi program.",
    meta: "4 fokus program",
  },
  {
    href: "/struktur-kepengurusan",
    title: "Struktur & Tata Kelola",
    description:
      "Susunan organ yayasan dan pembagian peran Dewan Pembina, Pengawas, serta Pengurus.",
    meta: "Organisasi",
  },
  {
    href: "/informasi-publik/laporan",
    title: "Laporan & Transparansi",
    description:
      "Prinsip tata kelola dan status laporan program serta keuangan.",
    meta: "Transparansi",
  },
  {
    href: "#dokumen-publik",
    title: "Dokumen Publik",
    description:
      "Daftar dokumen lembaga beserta status ketersediaannya.",
    meta: "Daftar dokumen",
  },
  {
    href: "/faq",
    title: "Pertanyaan Umum (FAQ)",
    description:
      "Jawaban singkat seputar yayasan, program, kolaborasi, dan layanan.",
    meta: "Tanya jawab",
  },
  {
    href: "/pengaduan",
    title: "Pengaduan & Aspirasi",
    description:
      "Kanal resmi untuk menyampaikan masukan, pengaduan, atau aspirasi masyarakat.",
    meta: "Kanal pengaduan",
  },
];

function StatusBadge({ status }: { status: PublicDocumentStatus }) {
  const tone =
    status === "Tersedia"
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

export default function InformasiPublikPage() {
  const jsonLd = webPageJsonLd({
    name: `Informasi Publik — ${siteConfig.name}`,
    description: DESCRIPTION,
    path: PATH,
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Informasi Publik", path: PATH },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <PublicPageHero
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Informasi Publik" }]}
        eyebrow="Informasi Publik"
        title="Keterbukaan informasi untuk bersama"
        description="Kami membuka informasi mengenai identitas lembaga, program, tata kelola, dan layanan agar masyarakat mudah mengakses informasi serta ikut mengawasi jalannya program."
      >
        <p className="text-xs text-emerald-100/75">
          Terakhir diperbarui: {publicInfoUpdatedAt}
        </p>
      </PublicPageHero>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Sekilas Lembaga"
          title="Identitas & legalitas"
          description="Informasi dasar mengenai keberadaan dan kedudukan Yayasan Mitra Innhofarm Nusantara."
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
          <Link href="/profil" className="hover:text-emerald-900">
            Profil lengkap lembaga →
          </Link>
          <Link href="/dokumentasi" className="hover:text-emerald-900">
            Dokumentasi legalitas →
          </Link>
          <Link
            href="/struktur-kepengurusan"
            className="hover:text-emerald-900"
          >
            Struktur kepengurusan →
          </Link>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeading
            eyebrow="Jelajahi"
            title="Informasi yang dapat diakses"
            description="Pilih topik yang ingin Anda ketahui. Semua halaman disusun dengan bahasa sederhana dan diperbarui berkala."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INFO_LINKS.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04} className="h-full">
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-sm border border-stone-200 bg-stone-50 p-5 transition-colors hover:border-emerald-300 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                    {item.meta}
                  </span>
                  <h3 className="mt-2 text-base font-semibold tracking-tight text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {item.description}
                  </p>
                  <span
                    aria-hidden
                    className="mt-auto pt-4 text-sm font-medium text-emerald-700"
                  >
                    Buka{" "}
                    <span className="inline-block transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="dokumen-publik"
        className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <SectionHeading
          eyebrow="Dokumen Publik"
          title="Daftar dokumen & status"
          description="Dokumen yang tersedia dapat langsung dibuka. Dokumen berstatus khusus dapat diajukan melalui sekretariat sesuai ketentuan."
        />

        <div className="mt-8 overflow-hidden rounded-sm border border-stone-200 bg-white shadow-sm">
          <div className="hidden gap-4 border-b border-stone-200 bg-stone-50 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500 sm:grid sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.55fr)_minmax(0,0.8fr)]">
            <span>Dokumen</span>
            <span>Keterangan</span>
            <span>Status</span>
          </div>

          <ul className="divide-y divide-stone-200">
            {publicDocuments.map((doc) => (
              <li
                key={doc.name}
                className="grid gap-2 px-5 py-4 sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.55fr)_minmax(0,0.8fr)] sm:gap-4"
              >
                <p className="text-sm font-semibold text-stone-900">
                  {doc.name}
                </p>
                <div>
                  <p className="text-sm leading-6 text-stone-600">
                    {doc.description}
                  </p>
                  {doc.note ? (
                    <p className="mt-1 text-xs leading-5 text-stone-500">
                      {doc.note}
                    </p>
                  ) : null}
                </div>
                <div className="flex flex-col items-start gap-1.5">
                  <StatusBadge status={doc.status} />
                  {doc.href ? (
                    <Link
                      href={doc.href}
                      className="text-xs font-medium text-emerald-700 underline-offset-2 hover:text-emerald-900 hover:underline"
                    >
                      Lihat →
                    </Link>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-5 max-w-3xl text-sm leading-6 text-stone-600">
          Daftar dokumen dan statusnya diperbarui secara berkala oleh
          Sekretariat. Dokumen bertanda <strong>Dalam penyusunan</strong>{" "}
          belum dapat dipublikasikan, sedangkan dokumen{" "}
          <strong>Terbatas</strong> hanya tersedia bagi pihak yang berhak atau
          melalui permintaan resmi. Informasi yang bersifat pribadi atau rahasia
          tidak dibuka untuk publik.
        </p>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeading
            eyebrow="Permohonan Informasi"
            title="Cara meminta informasi"
            description="Sampaikan permintaan melalui kontak resmi. Kami akan mencatat dan menindaklanjuti sesuai ketersediaan informasi dan ketentuan yang berlaku."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {informationRequestSteps.map((step, index) => (
              <Reveal
                key={step.title}
                delay={index * 0.05}
                className="h-full"
              >
                <div className="h-full rounded-sm border border-stone-200 bg-stone-50 p-5">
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

          <div className="mt-8 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-sm border border-stone-200 bg-stone-50 p-5">
              <p className="text-sm font-semibold text-stone-900">
                Ketentuan permohonan
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Permohonan yang berisi data pribadi pihak lain, informasi
                rahasia, atau dokumen yang belum ditetapkan untuk publik tidak
                dapat diberikan. Bila informasi yang diminta tidak tersedia,
                kami akan menyampaikan alasannya.
              </p>
            </div>

            <div className="rounded-sm border border-stone-200 bg-stone-50 p-5">
              <p className="text-sm font-semibold text-stone-900">
                Kanal permohonan resmi
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Email:{" "}
                <a
                  href={contactInfo.emailHref}
                  className="break-all font-medium text-emerald-700 hover:text-emerald-900"
                >
                  {contactInfo.email}
                </a>
                <br />
                WhatsApp/Telepon:{" "}
                <a
                  href={contactInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-emerald-700 hover:text-emerald-900"
                >
                  {contactInfo.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <Reveal>
          <CtaBanner
            title="Membutuhkan informasi atau ingin menyampaikan masukan?"
            description="Hubungi sekretariat untuk permohonan informasi, atau gunakan kanal pengaduan untuk menyampaikan masukan dan aspirasi."
            primary={{ href: "/kontak", label: "Hubungi Kami" }}
            secondary={{ href: "/pengaduan", label: "Pengaduan & Aspirasi" }}
          />
        </Reveal>
      </section>
    </>
  );
}
