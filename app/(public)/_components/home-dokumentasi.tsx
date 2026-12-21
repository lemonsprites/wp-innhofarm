import Link from "next/link";
import { DokumentasiGrid } from "@/components/dokumentasi-grid";
import { EmptyState } from "@/components/empty-state";
import { Reveal } from "@/components/motion/reveal";
import { getDokumentasiList } from "@/lib/wp";

/** Preview 3 dokumentasi terbaru (CPT dokumentasi, ter-cache). */
export async function HomeDokumentasi() {
  const { items } = await getDokumentasiList({ perPage: 3 });

  return (
    <section className="border-y border-stone-200 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Dokumentasi
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              Catatan &amp; dokumentasi kegiatan
            </h2>
          </div>
          <Link
            href="/dokumentasi"
            className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
          >
            Semua dokumentasi →
          </Link>
        </Reveal>

        <div className="mt-8">
          {items.length === 0 ? (
            <EmptyState
              title="Belum ada dokumentasi"
              description="Dokumentasi kegiatan yang dipublikasikan di WordPress akan tampil di sini."
            />
          ) : (
            <DokumentasiGrid items={items} />
          )}
        </div>
      </div>
    </section>
  );
}
