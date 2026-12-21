import Link from "next/link";
import { HoverLift } from "@/components/motion/hover-lift";
import { Reveal } from "@/components/motion/reveal";
import { programs } from "@/lib/content";

/** Fokus & program lembaga (konten statis dari lib/content.ts). */
export function HomePrograms() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Fokus &amp; Program
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            Apa yang kami kerjakan
          </h2>
          <p className="mt-3 text-sm leading-6 text-stone-600 sm:text-base">
            Empat fokus utama kami dalam mendorong pertanian yang lestari,
            mandiri, dan berkelanjutan.
          </p>
        </div>
        <Link
          href="/kontak"
          className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
        >
          Diskusikan program →
        </Link>
      </Reveal>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {programs.map((program, index) => (
          <Reveal key={program.title} delay={index * 0.07} className="h-full">
            <HoverLift className="h-full">
              <div className="flex h-full flex-col rounded-sm border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-emerald-50 text-xs font-semibold text-emerald-700">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-base font-semibold text-stone-900">
                  {program.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {program.description}
                </p>
              </div>
            </HoverLift>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
