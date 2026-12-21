import Link from "next/link";

/** Strip ringkas Fitur Kontribusi di beranda (detail kartu ada di /kontribusi). */
export function HomeKontribusi() {
  return (
    <section className="relative overflow-hidden border-y border-emerald-900 bg-emerald-950 py-9 text-white sm:py-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gold"
      />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Fitur Kontribusi
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-gold/50 bg-gold/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
              Segera Hadir
            </span>
          </div>
          <h2 className="mt-2 text-balance text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Dukung program kami secara transparan
          </h2>
          <p className="mt-1.5 text-pretty text-sm leading-6 text-emerald-100/80">
            Fitur kontribusi sedang dikembangkan. Kanal resmi akan diumumkan
            melalui situs ini.
          </p>
        </div>

        <Link
          href="/kontribusi"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-gold px-5 py-2.5 text-sm font-semibold text-stone-900 shadow-sm transition-colors hover:bg-[#fccb88] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Lihat Fitur Kontribusi <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
