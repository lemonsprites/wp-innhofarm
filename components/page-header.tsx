import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
  imageSrc?: string;
}

/** Header halaman listing (Dokumentasi, Galeri) ala template nature. */
export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
  imageSrc = "/images/kegiatan-diskusi.jpg",
}: PageHeaderProps) {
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
          {breadcrumbs ? (
            <Breadcrumbs
              items={breadcrumbs}
              tone="onDark"
              className="[&_ol]:justify-center"
            />
          ) : null}
          <p
            className={`${breadcrumbs ? "mt-7" : ""} text-xs font-semibold uppercase tracking-[0.18em] text-gold`}
          >
            {eyebrow}
          </p>
          <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-3 text-pretty text-sm leading-6 text-emerald-50/85 sm:text-base">
              {description}
            </p>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}
