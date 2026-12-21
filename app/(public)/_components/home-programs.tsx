import Link from "next/link";
import { HoverLift } from "@/components/motion/hover-lift";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { programs } from "@/lib/content";

/** Fokus & program lembaga (konten statis dari lib/content.ts). */
export function HomePrograms() {
  return (
    <section className="bg-stone-50">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Layanan & Program"
          title="Apa yang kami kerjakan"
          description="Empat fokus utama kami dalam mendorong pertanian yang lestari, mandiri, dan berkelanjutan."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program, index) => (
            <Reveal key={program.title} delay={index * 0.07} className="h-full">
              <HoverLift className="h-full">
                <div className="flex h-full flex-col rounded-sm border border-stone-200 border-t-2 border-t-gold bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-emerald-700 text-sm font-semibold text-white shadow-sm">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-stone-900">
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

        <div className="mt-9 text-center">
          <Link
            href="/program"
            className="inline-flex items-center gap-2 rounded-sm border border-emerald-700 px-5 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-700 hover:text-white"
          >
            Pelajari program kami <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
