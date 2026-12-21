import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { NoteBox } from "@/components/note-box";
import { SectionHeading } from "@/components/section-heading";

const INFO_ITEMS = [
  {
    href: "/informasi-publik",
    title: "Pusat Informasi Publik",
    description:
      "Identitas lembaga, daftar dokumen publik, dan prosedur permintaan informasi.",
  },
  {
    href: "/informasi-publik/laporan",
    title: "Laporan & Transparansi",
    description:
      "Prinsip tata kelola dan status laporan kegiatan serta keuangan.",
  },
  {
    href: "/faq",
    title: "Pertanyaan Umum",
    description:
      "Jawaban singkat seputar yayasan, program, kolaborasi, dan layanan.",
  },
  {
    href: "/pengaduan",
    title: "Pengaduan & Aspirasi",
    description:
      "Kanal resmi untuk menyampaikan masukan, pengaduan, atau aspirasi.",
  },
] as const;

/** Ringkasan keterbukaan informasi publik di beranda. */
export function HomePublicInfo() {
  return (
    <section className="border-y border-stone-200 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Keterbukaan Informasi"
          title="Informasi publik untuk masyarakat"
          description="Kami percaya informasi yang terbuka memudahkan masyarakat untuk memahami, berpartisipasi, dan ikut mengawasi jalannya program."
          action={
            <Link
              href="/informasi-publik"
              className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
            >
              Pusat Informasi Publik →
            </Link>
          }
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INFO_ITEMS.map((item, index) => (
            <Reveal key={item.href} delay={index * 0.05} className="h-full">
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-sm border border-stone-200 bg-stone-50 p-5 transition-colors hover:border-emerald-300 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <span className="text-xs font-semibold tabular-nums text-emerald-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-base font-semibold tracking-tight text-stone-900">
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

        <NoteBox className="mt-8" title="Catatan">
          <p>
            Sebagian data, seperti laporan tahunan dan laporan keuangan,
            belum tersedia untuk publik dan ditandai secara terbuka di halaman
            informasi publik. Data tersebut akan diperbarui secara berkala
            setelah tersedia dan diverifikasi.
          </p>
        </NoteBox>
      </div>
    </section>
  );
}
