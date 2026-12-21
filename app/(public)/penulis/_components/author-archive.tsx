import Link from "next/link";
import { AdBanner } from "@/components/ads/ad-banner";
import { AuthorAvatar } from "@/components/author-avatar";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { EmptyState } from "@/components/empty-state";
import { Reveal } from "@/components/motion/reveal";
import { Pagination } from "@/components/pagination";
import { PostGrid } from "@/components/post-grid";
import { getAuthorBio } from "@/lib/authors";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import type { WpAuthor, WpPost } from "@/lib/wp";

interface AuthorArchiveProps {
  author: WpAuthor;
  posts: WpPost[];
  page: number;
  total: number;
  totalPages: number;
  /** Path halaman 1, mis. "/penulis/innho_admin". */
  basePath: string;
}

/** Halaman arsip profil penulis: identitas, bio, dan seluruh berita penulis. */
export function AuthorArchive({
  author,
  posts,
  page,
  total,
  totalPages,
  basePath,
}: AuthorArchiveProps) {
  const bio = getAuthorBio(author);
  const pagePath = page > 1 ? `${basePath}/page/${page}` : basePath;

  const crumbs: Crumb[] = [
    { label: "Beranda", href: "/" },
    { label: "Berita", href: "/berita" },
    { label: "Penulis", href: "/penulis" },
    ...(page > 1 ? [{ label: author.name, href: basePath }] : []),
    { label: page > 1 ? `Halaman ${page}` : author.name },
  ];

  const ldCrumbs = [
    { name: "Beranda", path: "/" },
    { name: "Berita", path: "/berita" },
    { name: "Penulis", path: "/penulis" },
    ...(page > 1 ? [{ name: author.name, path: basePath }] : []),
    { name: page > 1 ? `Halaman ${page}` : author.name, path: pagePath },
  ];

  const person = {
    "@type": "Person",
    "@id": `${absoluteUrl(author.link)}#person`,
    name: author.name,
    url: absoluteUrl(author.link),
    description: bio,
    ...(author.avatarUrl ? { image: author.avatarUrl } : {}),
    ...(author.website && author.website !== siteConfig.url
      ? { sameAs: author.website }
      : {}),
    worksFor: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      name: `${author.name} — Penulis — ${siteConfig.name}`,
      description: bio,
      url: absoluteUrl(pagePath),
      inLanguage: "id-ID",
      isPartOf: {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      mainEntity: person,
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `Berita oleh ${author.name}${page > 1 ? ` — Halaman ${page}` : ""}`,
      numberOfItems: posts.length,
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: post.title,
        url: absoluteUrl(post.link),
      })),
    },
    breadcrumbJsonLd(ldCrumbs),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Reveal>
          <Breadcrumbs items={crumbs} />
          <header className="mt-6 overflow-hidden rounded-sm border border-stone-200 border-t-2 border-t-gold bg-stone-100 shadow-sm">
            <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
              <AuthorAvatar
                author={author}
                size={96}
                className="border-4 border-white shadow-sm"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                  Penulis
                </p>
                <h1 className="mt-2 break-words text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
                  {author.name}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600 sm:text-base">
                  {bio}
                </p>
                <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-emerald-800">
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-gold" />
                  {total} berita
                  {page > 1 ? ` · Halaman ${page}` : ""}
                </p>
              </div>
            </div>
          </header>
        </Reveal>

        <AdBanner
          slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARSIP}
          className="mt-8"
          minHeightClass="min-h-[120px]"
        />

        <div className="mt-8">
          {posts.length === 0 ? (
            <EmptyState
              title="Belum ada berita"
              description={`Belum ada berita yang ditulis oleh ${author.name}.`}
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
            href="/penulis"
            className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
          >
            Lihat tim penulis <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </>
  );
}
