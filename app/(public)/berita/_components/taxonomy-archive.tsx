import Link from "next/link";
import type { ReactNode } from "react";
import { AdBanner } from "@/components/ads/ad-banner";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { EmptyState } from "@/components/empty-state";
import { Reveal } from "@/components/motion/reveal";
import { Pagination } from "@/components/pagination";
import { PostGrid } from "@/components/post-grid";
import type { WpPost } from "@/lib/wp/types";

interface TaxonomyArchiveProps {
  eyebrow: string;
  title: string;
  description?: string;
  total: number;
  posts: WpPost[];
  page: number;
  totalPages: number;
  /** Path halaman 1, mis. "/berita/kategori/kegiatan". */
  basePath: string;
  crumbs: Crumb[];
  emptyTitle?: string;
  emptyDescription?: string;
  children?: ReactNode;
}

/** Kerangka halaman arsip kategori / tagar: header, grid berita, paginasi. */
export function TaxonomyArchive({
  eyebrow,
  title,
  description,
  total,
  posts,
  page,
  totalPages,
  basePath,
  crumbs,
  emptyTitle = "Belum ada berita",
  emptyDescription = "Belum ada berita yang dipublikasikan di arsip ini.",
  children,
}: TaxonomyArchiveProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Reveal>
        <Breadcrumbs items={crumbs} />
        <header className="mt-6 border-b border-stone-200 pb-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                {eyebrow}
              </p>
              <h1 className="mt-2 max-w-3xl text-balance break-words text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
                {title}
              </h1>
              {description ? (
                <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600 sm:text-base">
                  {description}
                </p>
              ) : null}
            </div>
            <p className="shrink-0 text-sm text-stone-500">
              {total} berita{page > 1 ? ` · Halaman ${page}` : ""}
            </p>
          </div>
        </header>
      </Reveal>

      {children ? <div className="mt-6">{children}</div> : null}

      <AdBanner
        slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARSIP}
        className="mt-8"
        minHeightClass="min-h-[120px]"
      />

      <div className="mt-8">
        {posts.length === 0 ? (
          <EmptyState
            title={emptyTitle}
            description={emptyDescription}
            actionHref="/berita"
            actionLabel="Lihat semua berita"
          />
        ) : (
          <PostGrid posts={posts} priorityCount={3} />
        )}

        <Pagination
          page={page}
          totalPages={totalPages}
          basePath={basePath}
          variant="path"
        />
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6">
        <Link
          href="/berita"
          className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
        >
          ← Kembali ke portal berita
        </Link>
        <Link
          href="/berita/kategori"
          className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
        >
          Jelajahi kategori lain <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}
