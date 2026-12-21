import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { aboutContent } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import type { WpPage } from "@/lib/wp";

export function AboutHero({ page }: { page: WpPage | null }) {
  return (
    <section className="relative overflow-hidden border-b border-stone-200 bg-stone-100">
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <Reveal>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            <span aria-hidden className="h-0.5 w-6 bg-gold" />
            Profil
          </p>
          <h1 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
            {page?.title || siteConfig.name}
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-stone-600 sm:text-lg">
            {page?.excerpt || siteConfig.description}
          </p>
          {aboutContent.legal.value ? (
            <p className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-sm border border-emerald-200 bg-white/85 px-4 py-2 text-xs text-stone-600 shadow-sm">
              <span className="font-semibold uppercase tracking-wide text-emerald-700">
                {aboutContent.legal.label}
              </span>
              <span>{aboutContent.legal.value}</span>
            </p>
          ) : null}
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mb-6 lg:mb-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border-4 border-white bg-stone-200 shadow-lg">
              <Image
                src="/images/kegiatan-pameran.jpg"
                alt="Foto bersama tim Yayasan Mitra Innhofarm Nusantara di stan pameran"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-4 flex h-16 w-16 items-center justify-center rounded-sm border border-gold/50 bg-white shadow-md">
              <Image
                src="/logo-mark.png"
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 object-contain"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
