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

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HomeHero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 44]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-stone-200 bg-stone-50"
    >
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-10 pt-14 sm:px-6 sm:pb-12 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:pb-14 lg:pt-20">
        <div>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-sm border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-medium text-emerald-800 shadow-sm"
          >
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Yayasan berbadan hukum · Ciamis, Jawa Barat
          </motion.p>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="mt-6 max-w-xl text-balance text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.08]"
          >
            Bersama membangun pertanian yang mandiri dan pangan yang terjamin.
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
            className="mt-5 max-w-xl text-pretty text-base leading-7 text-stone-600 sm:text-lg"
          >
            Kami mendampingi petani dan masyarakat desa melalui inovasi
            pertanian, pemberdayaan, dan kolaborasi lintas sektor — dari
            Ciamis untuk Nusantara.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/program"
              className="inline-flex items-center gap-2 rounded-sm bg-emerald-700 px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-800"
            >
              Lihat Program Kami <span aria-hidden>→</span>
            </Link>
            <Link
              href="/kontak"
              className="inline-flex items-center gap-2 rounded-sm border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-stone-800 transition-colors hover:border-emerald-300 hover:text-emerald-800"
            >
              Hubungi Sekretariat
            </Link>
            <Link
              href="/profil"
              className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-emerald-800 transition-colors hover:text-emerald-950"
            >
              Profil Lembaga <span aria-hidden>→</span>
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
          className="relative mx-auto mb-6 w-full max-w-lg lg:mb-0 lg:max-w-none"
        >
          <motion.div
            style={reduceMotion ? undefined : { y: imageY }}
            className="relative"
          >
            <div className="rounded-sm border border-stone-200 bg-white p-1.5 shadow-sm sm:p-2">
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-stone-100">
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
                  className="absolute inset-0 bg-gradient-to-t from-stone-950/55 via-stone-950/5 to-transparent"
                />
                <p className="absolute inset-x-4 bottom-4 max-w-[12rem] text-xs font-medium leading-5 text-white sm:text-sm">
                  Dokumentasi kegiatan · Pameran &amp; bazar produk pertanian
                </p>
              </div>
            </div>

            <div className="absolute -bottom-8 -right-2 hidden w-44 overflow-hidden rounded-sm border border-stone-200 bg-white p-1.5 shadow-md sm:block sm:w-52">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-stone-100">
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

      <div className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
        <dl className="grid gap-4 border-t border-stone-200 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
              Badan hukum
            </dt>
            <dd className="mt-1 text-sm font-medium text-stone-900">
              {aboutContent.legal.label}
            </dd>
            <dd className="mt-0.5 text-xs leading-5 text-stone-500">
              {aboutContent.legal.value}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
              Kedudukan
            </dt>
            <dd className="mt-1 text-sm font-medium text-stone-900">
              Kabupaten Ciamis, Jawa Barat
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
              Fokus kerja
            </dt>
            <dd className="mt-1 text-sm font-medium text-stone-900">
              4 program utama
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
              Sikap kami
            </dt>
            <dd className="mt-1 text-sm font-medium text-stone-900">
              Terbuka untuk kolaborasi
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
