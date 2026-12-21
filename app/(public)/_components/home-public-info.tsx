import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";

const INFO_ITEMS = [
  { href: "/informasi-publik", title: "Pusat Informasi Publik" },
  { href: "/informasi-publik/laporan", title: "Laporan & Transparansi" },
  { href: "/faq", title: "Pertanyaan Umum (FAQ)" },
  { href: "/pengaduan", title: "Pengaduan & Aspirasi" },
] as const;

/** Ringkasan keterbukaan informasi publik di beranda (versi ringkas). */
export function HomePublicInfo() {
  return (
    <section className="border-y border-stone-200 bg-stone-50">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <SectionHeading
          compact
          eyebrow="Keterbukaan Informasi"
          title="Informasi publik"
          description="Akses cepat ke informasi lembaga, laporan, FAQ, dan kanal pengaduan."
          action={
            <Link
              href="/informasi-publik"
              className="text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
            >
              Pusat Informasi Publik →
            </Link>
          }
        />

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {INFO_ITEMS.map((item, index) => (
            <Reveal key={item.href} delay={index * 0.04} className="h-full">
              <Link
                href={item.href}
                className="group flex h-full items-center gap-3 rounded-sm border border-stone-200 bg-white px-4 py-3 transition-colors hover:border-emerald-300 hover:bg-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <span className="text-[11px] font-semibold tabular-nums text-emerald-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-sm font-semibold leading-snug text-stone-900">
                  {item.title}
                </span>
                <span
                  aria-hidden
                  className="text-emerald-700 transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
