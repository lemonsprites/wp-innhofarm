"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { formatDate } from "@/lib/format";
import type { WpGalleryImage } from "@/lib/wp";

/** Grid foto galeri + lightbox animasi (prev/next, Escape, panah keyboard). */
export function GalleryGrid({ images }: { images: WpGalleryImage[] }) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active =
    activeIndex !== null ? (images[activeIndex] ?? null) : null;

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? null : (index - 1 + images.length) % images.length,
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? null : (index + 1) % images.length,
    );
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, close, showPrev, showNext]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {images.map((image, index) => (
          <motion.li
            key={image.id}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -40px 0px" }}
            transition={{
              duration: 0.45,
              delay: Math.min(index, 7) * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Buka foto: ${image.caption || image.alt}`}
              className="group relative block aspect-square w-full overflow-hidden rounded-sm bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/70 to-transparent p-3 text-left text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                {image.caption || formatDate(image.date)}
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {active && activeIndex !== null ? (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau foto galeri"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-stone-950/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              onClick={(event) => event.stopPropagation()}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col"
            >
              <div className="flex items-center justify-between text-white">
                <p className="text-sm text-stone-300">
                  {activeIndex + 1} / {images.length}
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="rounded-sm border border-white/30 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/10"
                >
                  Tutup ✕
                </button>
              </div>

              <div className="relative mt-4 min-h-0 flex-1">
                <Image
                  src={active.url}
                  alt={active.alt}
                  fill
                  sizes="(min-width: 1024px) 1024px, 100vw"
                  className="object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 text-white">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Foto sebelumnya"
                  className="rounded-sm border border-white/30 px-4 py-2 text-sm font-medium transition-colors hover:bg-white/10"
                >
                  ←
                </button>
                <div className="text-center">
                  <p className="text-sm text-stone-200">
                    {active.caption || active.alt}
                  </p>
                  {active.date ? (
                    <p className="mt-0.5 text-xs text-stone-400">
                      {formatDate(active.date)}
                    </p>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Foto berikutnya"
                  className="rounded-sm border border-white/30 px-4 py-2 text-sm font-medium transition-colors hover:bg-white/10"
                >
                  →
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
