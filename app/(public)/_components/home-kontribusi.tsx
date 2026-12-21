import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { kontribusiPreviews } from "@/lib/public-info";

/**
 * Section Fitur Kontribusi ala template nature (Donation/Causes): latar hijau
 * tua, kartu program dengan badge "Segera Hadir", dan progress bar placeholder.
 */
export function HomeKontribusi() {
  return (
    <section className="relative overflow-hidden border-y border-emerald-900 bg-emerald-950 py-16 text-white sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gold"
      />
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Fitur Kontribusi
          </p>
          <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Fitur kontribusi segera hadir
          </h2>
          <p className="mt-3 text-pretty text-sm leading-6 text-emerald-100/85 sm:text-base">
            Kami sedang menyiapkan fitur kontribusi untuk mendukung program
            pertanian, pemberdayaan masyarakat, dan ketahanan pangan secara
            transparan.
          </p>
          <span className="mt-5 inline-flex items-center gap-2 rounded-sm border border-gold/50 bg-gold/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
            Sedang dikembangkan
          </span>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {kontribusiPreviews.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-emerald-800 bg-emerald-900/60">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/25 to-transparent"
                  />
                  <span className="absolute left-3 top-3 rounded-sm bg-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-stone-900">
                    Segera Hadir
                  </span>
                  <span className="absolute bottom-3 left-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-100/85">
                    {item.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-emerald-100/80">
                    {item.description}
                  </p>

                  <div className="mt-4 border-t border-emerald-800 pt-4">
                    <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-wide text-emerald-200/70">
                      <span>Progres dukungan</span>
                      <span>Segera diumumkan</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-sm bg-emerald-800">
                      <div className="h-full w-0 bg-gold" />
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-9 text-center">
          <Link
            href="/kontribusi"
            className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 text-sm font-semibold text-stone-900 shadow-sm transition-colors hover:bg-[#fccb88]"
          >
            Lihat Fitur Kontribusi <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
