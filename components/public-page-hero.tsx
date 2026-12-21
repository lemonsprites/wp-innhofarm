import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";

interface PublicPageHeroProps {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

/**
 * Hero halaman statis (Program, Informasi Publik, FAQ, Pengaduan, Kontak):
 * latar lembut, breadcrumb, judul besar, dan deskripsi yang mudah dibaca.
 */
export function PublicPageHero({
  crumbs,
  eyebrow,
  title,
  description,
  children,
}: PublicPageHeroProps) {
  return (
    <section className="border-b border-stone-200 bg-stone-50">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs items={crumbs} />
        <div className="mt-7 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 text-pretty text-base leading-7 text-stone-600 sm:text-lg">
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-6">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
