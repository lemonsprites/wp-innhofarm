import Link from "next/link";
import { AgendaCard } from "@/components/agenda-card";
import { Reveal } from "@/components/motion/reveal";
import { getAgendaList } from "@/lib/wp";

/** Section agenda mendatang di beranda (tersembunyi bila belum ada agenda). */
export async function HomeAgenda() {
  const upcoming = await getAgendaList({ status: "upcoming", limit: 3 });
  if (upcoming.length === 0) return null;

  return (
    <section className="border-y border-stone-200 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Agenda
          </p>
          <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            Agenda kegiatan mendatang
          </h2>
          <p className="mt-3 text-pretty text-sm leading-6 text-stone-600 sm:text-base">
            Jadwal kegiatan, pelatihan, dan pertemuan bersama masyarakat yang
            akan datang.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((agenda, index) => (
            <Reveal
              key={agenda.id}
              delay={index * 0.06}
              className="h-full"
            >
              <AgendaCard agenda={agenda} />
            </Reveal>
          ))}
        </div>

        <div className="mt-9 text-center">
          <Link
            href="/agenda"
            className="inline-flex items-center gap-2 rounded-sm border border-emerald-700 px-6 py-3 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
          >
            Lihat semua agenda <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
