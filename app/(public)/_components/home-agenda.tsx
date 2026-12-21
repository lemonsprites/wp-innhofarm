import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { formatAgendaDateRange, getAgendaDateParts } from "@/lib/format";
import { getAgendaList } from "@/lib/wp";

/** Agenda mendatang versi ringkas di beranda (maks. 2, tersembunyi bila kosong). */
export async function HomeAgenda() {
  const upcoming = await getAgendaList({ status: "upcoming", limit: 2 });
  if (upcoming.length === 0) return null;

  return (
    <section className="border-b border-stone-200 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <SectionHeading
          compact
          eyebrow="Agenda"
          title="Agenda mendatang"
          description="Jadwal kegiatan terdekat bersama masyarakat dan mitra."
          action={
            <Link
              href="/agenda"
              className="text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
            >
              Semua agenda →
            </Link>
          }
        />

        <div
          className={
            upcoming.length > 1
              ? "mt-6 grid gap-3 md:grid-cols-2"
              : "mt-6"
          }
        >
          {upcoming.map((item) => {
            const parts = getAgendaDateParts(item.startDate);
            return (
              <Link
                key={item.id}
                href={item.link}
                className="group flex items-center gap-4 rounded-sm border border-stone-200 border-l-2 border-l-gold bg-stone-50 px-4 py-3 transition-colors hover:border-emerald-300 hover:bg-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-sm bg-white text-center shadow-sm">
                  <span className="text-base font-semibold leading-none text-emerald-800">
                    {parts.day}
                  </span>
                  <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-stone-500">
                    {parts.month}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs text-stone-500">
                    {formatAgendaDateRange(item.startDate, item.endDate)}
                    {item.time ? ` · ${item.time}` : ""}
                  </p>
                  <h3 className="mt-0.5 truncate text-sm font-semibold tracking-tight text-stone-900 group-hover:text-emerald-700">
                    {item.title}
                  </h3>
                  {item.location ? (
                    <p className="mt-0.5 truncate text-xs text-stone-500">
                      {item.location}
                    </p>
                  ) : null}
                </div>
                <span
                  aria-hidden
                  className="text-emerald-700 transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
