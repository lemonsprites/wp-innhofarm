import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { PillarCards } from "@/components/pillar-cards";
import { SectionHeading } from "@/components/section-heading";
import { aboutContent } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { getAboutPage } from "@/lib/wp";

/** Ringkasan profil lembaga + tiga pilar. Data excerpt diambil dari WP page. */
export async function HomeAbout() {
  const aboutPage = await getAboutPage();
  const lead =
    aboutPage?.excerpt ||
    "Yayasan Mitra Innhofarm Nusantara hadir mendorong inovasi, pemberdayaan masyarakat, dan kolaborasi berkelanjutan di sektor pertanian serta ketahanan pangan Nusantara.";

  return (
    <section className="border-y border-stone-200 bg-stone-100">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="order-2">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              <span aria-hidden className="h-0.5 w-6 bg-gold" />
              Profil Lembaga
            </p>
            <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              {siteConfig.name}
            </h2>
            <p className="mt-4 text-pretty text-sm leading-7 text-stone-700 sm:text-base">
              {lead}
            </p>

            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-sm border border-stone-200 bg-white p-4 shadow-sm">
                <dt className="text-xs font-medium uppercase tracking-wide text-stone-500">
                  {aboutContent.legal.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-stone-900">
                  {aboutContent.legal.value}
                </dd>
              </div>
              <div className="rounded-sm border border-stone-200 bg-white p-4 shadow-sm">
                <dt className="text-xs font-medium uppercase tracking-wide text-stone-500">
                  Lokasi
                </dt>
                <dd className="mt-1 text-sm font-semibold text-stone-900">
                  Kabupaten Ciamis, Jawa Barat
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/profil"
                className="inline-flex items-center gap-2 rounded-sm bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
              >
                Lihat profil lengkap <span aria-hidden>→</span>
              </Link>
              <Link
                href="/informasi-publik"
                className="inline-flex items-center gap-2 rounded-sm border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:border-emerald-400"
              >
                Identitas &amp; informasi publik
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="order-1">
            <div className="relative mb-8 lg:mb-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border-4 border-white bg-stone-200 shadow-lg">
                <Image
                  src="/images/kegiatan-tim.jpg"
                  alt="Foto bersama pengurus dan tim Yayasan Mitra Innhofarm Nusantara"
                  fill
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 hidden w-40 overflow-hidden rounded-sm border-4 border-white bg-stone-200 shadow-lg sm:block">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/kegiatan-produk.jpg"
                    alt="Stan pameran dengan produk olahan dan program yayasan"
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute -left-3 -top-5 flex h-16 w-16 items-center justify-center rounded-sm border border-gold/50 bg-white shadow-md">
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

        <div className="mt-16">
          <SectionHeading
            align="center"
            eyebrow="Nilai Kami"
            title={siteConfig.tagline}
            description="Tiga prinsip yang menjadi pegangan dalam setiap program dan pendampingan."
          />
          <Reveal className="mt-8" delay={0.05}>
            <PillarCards />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
