"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { formatDate, readingTime } from "@/lib/format";
import type { WpPost } from "@/lib/wp/types";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const AUTOPLAY_MS = 6500;

/**
 * Slideshow headline utama portal berita: crossfade + efek zoom halus,
 * auto-advance (berhenti saat hover/fokus & prefers-reduced-motion), dot
 * indikator, dan tombol prev/next.
 */
export function NewsSpotlight({ posts }: { posts: WpPost[] }) {
  const reduceMotion = useReducedMotion();
  const count = posts.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeIndex = count > 0 ? index % count : 0;
  const active = posts[safeIndex];

  const goTo = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count],
  );

  useEffect(() => {
    if (reduceMotion || paused || count < 2) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [count, index, paused, reduceMotion]);

  if (!active) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Sorotan berita utama"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative h-full overflow-hidden rounded-sm border border-stone-200 bg-white shadow-sm sm:aspect-[16/10] sm:bg-stone-900 lg:aspect-auto lg:min-h-[28rem]"
    >
      {/* Area gambar: 16:10 di layar kecil, mengisi kartu penuh di sm+ */}
      <div className="relative aspect-[16/10] overflow-hidden sm:absolute sm:inset-0 sm:aspect-auto">
        {posts.map((post, i) => (
          <motion.div
            key={post.id}
            className="absolute inset-0"
            initial={false}
            animate={{
              opacity: i === safeIndex ? 1 : 0,
              scale: reduceMotion ? 1 : i === safeIndex ? 1.06 : 1,
            }}
            transition={{
              opacity: { duration: reduceMotion ? 0 : 0.8, ease: "easeInOut" },
              scale: {
                duration: reduceMotion ? 0 : i === safeIndex ? 8 : 0,
                ease: "linear",
              },
            }}
            aria-hidden={i !== safeIndex}
          >
            {post.image ? (
              <Image
                src={post.image.url}
                alt={post.image.alt}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 720px, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-emerald-900" />
            )}
          </motion.div>
        ))}

        <div
          aria-hidden
          className="absolute inset-0 hidden bg-gradient-to-t from-stone-950 via-stone-950/55 to-stone-950/5 sm:block"
        />

        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4 sm:p-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE }}
              className="flex flex-wrap gap-2"
            >
              {active.categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/berita/kategori/${encodeURIComponent(category.slug)}`}
                  className="rounded-sm bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-800 transition-colors hover:bg-white"
                >
                  {category.name}
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>

          {count > 1 ? (
            <span className="shrink-0 rounded-sm bg-stone-950/50 px-2.5 py-1 text-[11px] font-medium tabular-nums text-white/90 backdrop-blur">
              {String(safeIndex + 1).padStart(2, "0")} /{" "}
              {String(count).padStart(2, "0")}
            </span>
          ) : null}
        </div>
      </div>

      {/* Konten: alur biasa di layar kecil (di bawah gambar), overlay di sm+ */}
      <div className="relative p-4 sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-6 lg:p-8">
        {/* Semua slide ditumpuk dalam satu grid cell agar tinggi kartu mengikuti
            konten tertinggi dan tidak melompat saat slideshow berganti. */}
        <div className="grid">
          {posts.map((post, i) => {
            const isActive = i === safeIndex;
            return (
              <motion.div
                key={post.id}
                className={`col-start-1 row-start-1 ${
                  isActive ? "" : "pointer-events-none"
                }`}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  y: reduceMotion ? 0 : isActive ? 0 : 12,
                }}
                transition={{ duration: reduceMotion ? 0 : 0.45, ease: EASE }}
                aria-hidden={!isActive}
                inert={!isActive}
              >
                <p className="text-xs font-medium text-stone-500 sm:text-stone-300">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span aria-hidden className="mx-2">
                    ·
                  </span>
                  {readingTime(post.contentHtml)}
                </p>

                <h2 className="mt-2 max-w-2xl text-balance text-xl font-semibold leading-snug tracking-tight text-stone-900 sm:text-2xl sm:text-white lg:text-[2.1rem] lg:leading-tight">
                  <Link
                    href={post.link}
                    className="transition-colors hover:text-emerald-700 focus:outline-none focus-visible:underline sm:hover:text-emerald-200"
                  >
                    {post.title}
                  </Link>
                </h2>

                {post.excerpt ? (
                  <p className="mt-2 line-clamp-2 max-w-xl text-sm leading-6 text-stone-600 sm:text-stone-200">
                    {post.excerpt}
                  </p>
                ) : null}
              </motion.div>
            );
          })}
        </div>

        <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={active.link}
            className="inline-flex items-center gap-2 rounded-sm bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800 sm:bg-emerald-600 sm:hover:bg-emerald-500"
          >
            Baca selengkapnya <span aria-hidden>→</span>
          </Link>

          {count > 1 ? (
            <div className="flex items-center gap-1.5">
              <div className="mr-1.5 flex items-center gap-1.5">
                {posts.map((post, i) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Tampilkan berita ${i + 1}: ${post.title}`}
                    aria-current={i === safeIndex ? "true" : undefined}
                    className={`h-1.5 rounded-sm transition-all ${
                      i === safeIndex
                        ? "w-6 bg-emerald-600 sm:bg-emerald-400"
                        : "w-3 bg-stone-300 hover:bg-stone-400 sm:bg-white/40 sm:hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => goTo(safeIndex - 1)}
                aria-label="Berita sorotan sebelumnya"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-stone-300 bg-white text-stone-700 transition-colors hover:border-emerald-300 hover:text-emerald-800 sm:border-white/30 sm:bg-stone-950/40 sm:text-white sm:hover:bg-white sm:hover:text-stone-900"
              >
                <span aria-hidden>←</span>
              </button>
              <button
                type="button"
                onClick={() => goTo(safeIndex + 1)}
                aria-label="Berita sorotan berikutnya"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-stone-300 bg-white text-stone-700 transition-colors hover:border-emerald-300 hover:text-emerald-800 sm:border-white/30 sm:bg-stone-950/40 sm:text-white sm:hover:bg-white sm:hover:text-stone-900"
              >
                <span aria-hidden>→</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
