import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmptyState } from "@/components/empty-state";
import { Reveal } from "@/components/motion/reveal";
import { collectionPageJsonLd, serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { getCategories, getTags } from "@/lib/wp";
import { buildArchiveMetadata } from "@/lib/wp/seo";

const DESCRIPTION =
  "Jelajahi kategori dan tagar berita Yayasan Mitra Innhofarm Nusantara: kegiatan, program, pertanian, pemberdayaan masyarakat, ketahanan pangan, kemitraan, dan pengumuman.";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Kategori Berita",
  description: DESCRIPTION,
  path: "/berita/kategori",
});

export default async function KategoriBeritaPage() {
  const [categories, tags] = await Promise.all([getCategories(), getTags()]);

  const jsonLd = collectionPageJsonLd({
    name: `Kategori Berita — ${siteConfig.name}`,
    description: DESCRIPTION,
    path: "/berita/kategori",
    items: categories.map((category) => ({
      name: category.name,
      path: `/berita/kategori/${category.slug}`,
    })),
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Berita", path: "/berita" },
      { name: "Kategori", path: "/berita/kategori" },
    ],
  });

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <Reveal>
        <Breadcrumbs
          items={[
            { label: "Beranda", href: "/" },
            { label: "Berita", href: "/berita" },
            { label: "Kategori" },
          ]}
        />
        <header className="mt-6 border-b border-stone-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Kategori
          </p>
          <h1 className="mt-2 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Jelajahi Kategori Berita
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600 sm:text-base">
            Temukan berita dan gagasan Yayasan Mitra Innhofarm Nusantara sesuai
            topik: kegiatan lapangan, program, pertanian, pemberdayaan
            masyarakat, ketahanan pangan, kemitraan, hingga pengumuman resmi.
          </p>
        </header>
      </Reveal>

      {categories.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title="Belum ada kategori"
            description="Kategori berita akan muncul setelah berita dipublikasikan di WordPress."
            actionHref="/berita"
            actionLabel="Lihat semua berita"
          />
        </div>
      ) : (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal
              key={category.id}
              delay={Math.min(index, 5) * 0.05}
              className="h-full"
            >
              <Link
                href={`/berita/kategori/${encodeURIComponent(category.slug)}`}
                className="group flex h-full flex-col rounded-sm border border-stone-200 bg-white p-5 shadow-sm transition-colors hover:border-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold tabular-nums text-emerald-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-sm bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600">
                    {category.count} berita
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-semibold tracking-tight text-stone-900 transition-colors group-hover:text-emerald-800">
                  {category.name}
                </h2>
                {category.description ? (
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-stone-600">
                    {category.description}
                  </p>
                ) : null}
                <span
                  aria-hidden
                  className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-emerald-700"
                >
                  Lihat berita <span>→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      )}

      {tags.length > 0 ? (
        <section className="mt-14 border-t border-stone-200 pt-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Tagar
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900">
              Topik populer
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Link
                  key={tag.id}
                  href={`/berita/tag/${encodeURIComponent(tag.slug)}`}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-emerald-300 hover:text-emerald-800"
                >
                  #{tag.name}
                  <span className="text-[11px] tabular-nums text-stone-400">
                    {tag.count}
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </section>
      ) : null}

      <div className="mt-12 border-t border-stone-200 pt-6">
        <Link
          href="/berita"
          className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
        >
          ← Kembali ke portal berita
        </Link>
      </div>
    </div>
  );
}
