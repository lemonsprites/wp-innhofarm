import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { PublicPageHero } from "@/components/public-page-hero";
import { SectionHeading } from "@/components/section-heading";
import { contactInfo } from "@/lib/content";
import { serializeJsonLd, webPageJsonLd } from "@/lib/json-ld";
import {
  complaintScope,
  complaintSteps,
  publicInfoUpdatedAt,
} from "@/lib/public-info";
import { siteConfig } from "@/lib/site";
import { buildArchiveMetadata } from "@/lib/wp/seo";

const DESCRIPTION =
  "Kanal pengaduan dan aspirasi masyarakat Yayasan Mitra Innhofarm Nusantara: cara menyampaikan pengaduan, ruang lingkup, dan alur penanganan.";

const PATH = "/pengaduan";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Pengaduan & Aspirasi",
  description: DESCRIPTION,
  path: PATH,
});

const complaintSubject = encodeURIComponent(
  "Pengaduan/Aspirasi — Situs Innhofarm",
);
const complaintMailto = `${contactInfo.emailHref}?subject=${complaintSubject}`;
const complaintWhatsapp = `${contactInfo.whatsappUrl}?text=${encodeURIComponent(
  "Halo Sekretariat Yayasan Mitra Innhofarm Nusantara, saya ingin menyampaikan pengaduan/aspirasi.",
)}`;

export default function PengaduanPage() {
  const jsonLd = webPageJsonLd({
    name: `Pengaduan & Aspirasi — ${siteConfig.name}`,
    description: DESCRIPTION,
    path: PATH,
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Pengaduan & Aspirasi", path: PATH },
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
          { label: "Pengaduan & Aspirasi" },
        ]}
        eyebrow="Layanan Publik"
        title="Sampaikan pengaduan atau aspirasi Anda"
        description="Masukan dari masyarakat membantu kami bekerja lebih baik. Gunakan kanal resmi di bawah ini agar laporan tercatat dan dapat ditindaklanjuti."
      >
        <p className="text-xs text-emerald-100/75">
          Terakhir diperbarui: {publicInfoUpdatedAt}
        </p>
      </PublicPageHero>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Kanal Resmi"
          title="Pilih cara penyampaian"
          description="Sampaikan pengaduan atau aspirasi melalui salah satu kanal resmi berikut."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="flex h-full flex-col rounded-sm border border-stone-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
              Email
            </span>
            <h3 className="mt-2 text-base font-semibold tracking-tight text-stone-900">
              Kirim melalui email
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Cara paling rapi untuk melampirkan kronologi dan dokumen
              pendukung.
            </p>
            <a
              href={complaintMailto}
              className="mt-4 inline-flex w-fit items-center gap-2 rounded-sm bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
            >
              Tulis email <span aria-hidden>→</span>
            </a>
            <p className="mt-3 break-all text-xs text-stone-500">
              {contactInfo.email}
            </p>
          </div>

          <div className="flex h-full flex-col rounded-sm border border-stone-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
              WhatsApp
            </span>
            <h3 className="mt-2 text-base font-semibold tracking-tight text-stone-900">
              Hubungi via WhatsApp
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Untuk penyampaian singkat atau menanyakan langkah selanjutnya.
            </p>
            <a
              href={complaintWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-fit items-center gap-2 rounded-sm border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800 transition-colors hover:bg-emerald-100"
            >
              Buka WhatsApp <span aria-hidden>↗</span>
            </a>
            <p className="mt-3 text-xs text-stone-500">
              {contactInfo.phoneDisplay}
            </p>
          </div>

          <div className="flex h-full flex-col rounded-sm border border-stone-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
              Tatap muka
            </span>
            <h3 className="mt-2 text-base font-semibold tracking-tight text-stone-900">
              Kunjungi sekretariat
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {contactInfo.addressLines.join(", ")}
            </p>
            <Link
              href="/kontak#lokasi"
              className="mt-4 inline-flex w-fit items-center gap-2 rounded-sm border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-800 transition-colors hover:border-emerald-300 hover:text-emerald-800"
            >
              Lihat lokasi <span aria-hidden>→</span>
            </Link>
            <p className="mt-3 text-xs text-stone-500">
              Mohon konfirmasi terlebih dahulu.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-sm border border-stone-200 bg-stone-50 p-6">
                <h2 className="text-lg font-semibold tracking-tight text-stone-900">
                  Yang perlu disampaikan
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-stone-700">
                  <li className="flex gap-2.5">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-emerald-600" />
                    <span>
                      Nama dan kontak yang dapat dihubungi (bila bersedia).
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-emerald-600" />
                    <span>
                      Uraian singkat permasalahan atau aspirasi yang ingin
                      disampaikan.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-emerald-600" />
                    <span>
                      Waktu dan lokasi kejadian (bila berkaitan dengan kegiatan
                      tertentu).
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-emerald-600" />
                    <span>Pihak yang terkait atau diketahui.</span>
                  </li>
                  <li className="flex gap-2.5">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-emerald-600" />
                    <span>
                      Bukti pendukung seperti foto atau dokumen (bila ada).
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="h-full rounded-sm border border-stone-200 bg-stone-50 p-6">
                <h2 className="text-lg font-semibold tracking-tight text-stone-900">
                  Ruang lingkup
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-stone-700">
                  {complaintScope.map((scope) => (
                    <li key={scope} className="flex gap-2.5">
                      <span
                        aria-hidden
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-emerald-600"
                      />
                      <span>{scope}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="mt-6 rounded-sm border border-stone-200 bg-stone-50 p-5 sm:p-6">
            <h2 className="text-base font-semibold tracking-tight text-stone-900">
              Kerahasiaan &amp; tindak lanjut
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-stone-600">
              Identitas pelapor tidak dipublikasikan dan hanya digunakan untuk
              keperluan klarifikasi serta tindak lanjut. Hindari mengirim
              dokumen yang bersifat sangat rahasia melalui kanal yang tidak
              dijamin keamanannya. Pengaduan yang berkaitan dengan dugaan
              tindak pidana agar juga disampaikan kepada aparat berwenang.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Alur Penanganan"
          title="Bagaimana tindak lanjutnya?"
          description="Setiap laporan yang masuk melalui kanal resmi akan melalui tahapan berikut."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {complaintSteps.map((step, index) => (
            <div
              key={step.title}
              className="h-full rounded-sm border border-stone-200 bg-white p-5 shadow-sm"
            >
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
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
        <Reveal>
          <CtaBanner
            title="Butuh informasi lain sebelum menyampaikan pengaduan?"
            description="Lihat daftar pertanyaan umum atau pusat informasi publik untuk memahami layanan dan kewenangan yayasan."
            primary={{ href: "/faq", label: "Baca FAQ" }}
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
