"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { aboutContent } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HomeHero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-stone-200 bg-stone-50"
    >
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
        <div>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-sm border border-emerald-200 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-emerald-800 shadow-sm"
          >
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {siteConfig.tagline}
          </motion.p>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="mt-6 max-w-xl text-balance text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]"
          >
            Menumbuhkan inovasi pertanian &amp; ketahanan pangan Nusantara.
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
            className="mt-5 max-w-xl text-pretty text-base leading-7 text-stone-600 sm:text-lg"
          >
            {siteConfig.description}
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/profil"
              className="inline-flex items-center gap-2 rounded-sm bg-emerald-700 px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-800"
            >
              Profil Lembaga <span aria-hidden>→</span>
            </Link>
            <Link
              href="/dokumentasi"
              className="inline-flex items-center gap-2 rounded-sm border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-stone-800 transition-colors hover:border-emerald-300 hover:text-emerald-800"
            >
              Lihat Dokumentasi
            </Link>
            <Link
              href="/berita"
              className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-emerald-800 transition-colors hover:text-emerald-950"
            >
              Baca Berita <span aria-hidden>→</span>
            </Link>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: EASE }}
            className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-xs text-stone-500"
          >
            <span className="inline-flex items-center gap-1.5">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-3.5 w-3.5 text-emerald-600"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
              </svg>
              {aboutContent.legal.label}: {aboutContent.legal.value}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-3.5 w-3.5 text-emerald-600"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z"
                />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Kabupaten Ciamis, Jawa Barat
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          className="relative mx-auto mb-10 w-full max-w-lg lg:mb-0 lg:max-w-none"
        >
          <motion.div
            style={reduceMotion ? undefined : { y: imageY }}
            className="relative"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-white/70 bg-stone-100 shadow-md">
              <Image
                src="/images/kegiatan-pameran.jpg"
                alt="Foto bersama tim Yayasan Mitra Innhofarm Nusantara di stan pameran"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-emerald-950/30 via-transparent to-transparent"
              />
            </div>

            <motion.div
              style={reduceMotion ? undefined : { y: badgeY }}
              className="absolute -left-4 -top-6 sm:-left-8"
            >
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
                }
                className="flex items-center gap-2.5 rounded-sm border border-emerald-100 bg-white/95 px-3.5 py-2.5 shadow-md backdrop-blur"
              >
                <Image
                  src="/logo-mark.png"
                  alt=""
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
                <span className="flex flex-col leading-tight">
                  <span className="text-xs font-semibold text-stone-900">
                    {siteConfig.shortName}
                  </span>
                  <span className="text-[10px] text-stone-500">
                    Mitra Innhofarm Nusantara
                  </span>
                </span>
              </motion.div>
            </motion.div>

            <div className="absolute -bottom-10 -right-2 hidden w-44 overflow-hidden rounded-sm border-2 border-white bg-stone-100 shadow-sm sm:block sm:w-52">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/kegiatan-diskusi.jpg"
                  alt="Diskusi bersama pemangku kepentingan di area pertanian"
                  fill
                  sizes="208px"
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
