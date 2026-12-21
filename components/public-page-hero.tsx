import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";

interface PublicPageHeroProps {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  imageSrc?: string;
}

/**
 * Hero halaman dalam negeri ala template nature: foto kegiatan + overlay
 * hijau gelap, breadcrumb, judul putih, dan aksen gold.
 */
export function PublicPageHero({
  crumbs,
  eyebrow,
  title,
  description,
  children,
  imageSrc = "/images/kegiatan-produk.jpg",
}: PublicPageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-emerald-900 bg-emerald-950">
      <Image
        src={imageSrc}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-45"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-emerald-950/80 via-emerald-950/60 to-emerald-900/80"
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Breadcrumbs
            items={crumbs}
            tone="onDark"
            className="[&_ol]:justify-center"
          />
          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 text-pretty text-base leading-7 text-emerald-50/90 sm:text-lg">
              {description}
            </p>
          ) : null}
          {children ? (
            <div className="mt-6 flex justify-center">{children}</div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
