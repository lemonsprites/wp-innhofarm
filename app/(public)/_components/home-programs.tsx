import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { programs } from "@/lib/content";

/** Fokus & program lembaga (versi ringkas beranda). */
export function HomePrograms() {
  return (
    <section className="bg-stone-50">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <SectionHeading
          compact
          align="center"
          eyebrow="Layanan & Program"
          title="Apa yang kami kerjakan"
          description="Empat fokus utama untuk pertanian yang lestari, mandiri, dan berkelanjutan."
        />

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program, index) => (
            <Reveal key={program.title} delay={index * 0.05} className="h-full">
              <div className="flex h-full flex-col rounded-sm border border-stone-200 border-t-2 border-t-gold bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-emerald-700 text-xs font-semibold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base font-semibold leading-snug tracking-tight text-stone-900">
                    {program.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-5 text-stone-600">
                  {program.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/program"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
          >
            Pelajari program kami <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
