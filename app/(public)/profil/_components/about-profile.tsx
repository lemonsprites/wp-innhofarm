import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { WpContent } from "@/components/wp-content";
import { aboutContent } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import type { WpPage } from "@/lib/wp";

export function AboutProfile({ page }: { page: WpPage | null }) {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Profil
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900">
            Siapa kami
          </h2>
          <div className="mt-6">
            {page?.contentHtml ? (
              <WpContent html={page.contentHtml} />
            ) : (
              <div className="prose prose-stone max-w-none">
                <p>{siteConfig.description}</p>
                <p>
                  Kami percaya pembangunan pertanian yang berkelanjutan lahir dari
                  kolaborasi antara masyarakat, pemerintah, akademisi, dan pelaku
                  usaha. Melalui program inovasi, pemberdayaan, dan penguatan
                  ketahanan pangan, kami berkomitmen memberi manfaat yang
                  berkelanjutan bagi masyarakat.
                </p>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <aside className="flex flex-col gap-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-stone-100 shadow-sm">
              <Image
                src="/images/kegiatan-diskusi.jpg"
                alt="Diskusi bersama pemangku kepentingan di area pertanian"
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="rounded-sm border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-stone-900">Visi</h2>
              <p className="mt-3 text-sm leading-6 text-stone-600">
                {aboutContent.vision}
              </p>
            </div>
            <div className="rounded-sm border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-stone-900">Misi</h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-6 text-stone-600">
                {aboutContent.missions.map((mission) => (
                  <li key={mission} className="flex gap-2">
                    <span aria-hidden className="mt-1 text-emerald-600">
                      •
                    </span>
                    <span>{mission}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/struktur-kepengurusan"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800 transition-colors hover:bg-emerald-100"
            >
              Lihat struktur kepengurusan <span aria-hidden>→</span>
            </Link>
          </aside>
        </Reveal>
      </div>
      </div>
    </section>
  );
}
