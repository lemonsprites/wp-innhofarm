import Link from "next/link";
import { HoverLift } from "@/components/motion/hover-lift";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { programs } from "@/lib/content";

/** Fokus & program lembaga (konten statis dari lib/content.ts). */
export function HomePrograms() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Fokus & Program"
        title="Apa yang kami kerjakan"
        description="Empat fokus utama kami dalam mendorong pertanian yang lestari, mandiri, dan berkelanjutan."
        action={
          <Link
            href="/program"
            className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
          >
            Pelajari program →
          </Link>
        }
      />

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
