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
    <section ref={sectionRef} className="relative overflow-hidden bg-emerald-950">
      <div className="relative flex min-h-[560px] items-center overflow-hidden sm:min-h-[620px] lg:min-h-[660px]">
        <motion.div
          style={reduceMotion ? undefined : { y: imageY }}
          className="absolute inset-0 scale-110"
        >
          <Image
            src="/images/kegiatan-pameran.jpg"
            alt="Kegiatan Yayasan Mitra Innhofarm Nusantara bersama masyarakat"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-emerald-950/85 via-emerald-950/70 to-emerald-950/90"
        />
        <div aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-gold" />

        <div className="relative z-10 mx-auto w-full max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-sm border border-gold/60 bg-emerald-950/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold"
          >
            Yayasan Mitra Innhofarm Nusantara
          </motion.p>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="mt-6 text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]"
          >
            Bersama membangun pertanian yang mandiri dan pangan yang terjamin.
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
            className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-emerald-50/90 sm:text-lg"
          >
            Kami mendampingi petani dan masyarakat desa melalui inovasi
            pertanian, pemberdayaan, dan kolaborasi lintas sektor dari
            Ciamis untuk Nusantara.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/program"
              className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 text-sm font-semibold text-stone-900 shadow-sm transition-colors hover:bg-[#fccb88]"
            >
              Lihat Program Kami <span aria-hidden>→</span>
            </Link>
            <Link
              href="/kontribusi"
              className="inline-flex items-center gap-2 rounded-sm border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Kontribusi
              <span className="rounded-sm bg-gold px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-stone-900">
                Segera
              </span>
            </Link>
            <Link
              href="/kontak"
              className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-emerald-50 transition-colors hover:text-gold"
            >
              Hubungi Sekretariat <span aria-hidden>→</span>
            </Link>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: EASE }}
            className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-emerald-100/80"
          >
            <span className="inline-flex items-center gap-1.5">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-3.5 w-3.5 text-gold"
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
                className="h-3.5 w-3.5 text-gold"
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
      </div>
    </section>
  );
}
