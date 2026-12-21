import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AdBanner } from "@/components/ads/ad-banner";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { PostGridSkeleton } from "@/components/skeletons";
import { collectionPageJsonLd, serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { POSTS_PER_PAGE, getPosts } from "@/lib/wp";
import { buildArchiveMetadata } from "@/lib/wp/seo";
import { CategoryFilter } from "./_components/category-filter";
import { NewsHeadlines } from "./_components/news-headlines";
import { NewsSpotlight } from "./_components/news-spotlight";
import { BeritaPostList } from "./_components/post-list";

const DESCRIPTION =
  "Berita, kegiatan, program, dan kabar terbaru dari Yayasan Mitra Innhofarm Nusantara.";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Berita",
  description: DESCRIPTION,
  path: "/berita",
});

/** Jumlah berita untuk area sorotan: 3 slide utama + 3 headline pendamping. */
const LANDING_POSTS = 6;

export default async function BeritaPage(props: PageProps<"/berita">) {
  const { posts } = await getPosts({ perPage: LANDING_POSTS });
  const spotlightPosts = posts.slice(0, 3);
  const headlinePosts = posts.slice(3, 6);

  const jsonLd = collectionPageJsonLd({
    name: `Berita — ${siteConfig.name}`,
    description: DESCRIPTION,
    path: "/berita",
    items: posts.map((post) => ({ name: post.title, path: post.link })),
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Berita", path: "/berita" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <section className="border-b border-stone-200 bg-stone-50">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Reveal>
            <Breadcrumbs
              items={[{ label: "Beranda", href: "/" }, { label: "Berita" }]}
            />
            <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                  Berita
                </p>
                <h1 className="mt-2 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
                  Berita &amp; Kegiatan
                </h1>
                <p className="mt-3 max-w-2xl text-pretty text-sm leading-6 text-stone-600 sm:text-base">
                  Berita, kegiatan, program, dan cerita terbaru dari Yayasan Mitra
                  Innhofarm Nusantara.
                </p>
              </div>
              <p className="hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-stone-400 sm:flex">
                <span aria-hidden className="h-px w-8 bg-stone-300" />
                Portal Berita
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {spotlightPosts.length > 0 ? (
        <section
          aria-label="Sorotan berita"
          className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_1fr]"
        >
          <Reveal className="min-w-0">
            <NewsSpotlight posts={spotlightPosts} />
          </Reveal>
          {headlinePosts.length > 0 ? (
            <Reveal delay={0.08} className="h-full min-w-0">
              <NewsHeadlines posts={headlinePosts} />
            </Reveal>
          ) : null}
        </section>
      ) : null}

      <AdBanner
        slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_BERITA}
        className="mt-12"
        minHeightClass="min-h-[120px]"
      />

      <section id="semua-berita" className="mt-16 scroll-mt-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Arsip
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              Semua Berita
            </h2>
          </div>
          <Link
            href="/berita/kategori"
            className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
          >
            Jelajahi kategori <span aria-hidden>→</span>
          </Link>
        </Reveal>

        <Reveal className="mt-5" delay={0.05}>
          <CategoryFilter allHref="/berita#semua-berita" />
        </Reveal>

        {/* Bagian dinamis: membaca searchParams (page) */}
        <div className="mt-8">
          <Suspense fallback={<PostGridSkeleton count={POSTS_PER_PAGE} />}>
            <BeritaPostList searchParams={props.searchParams} />
          </Suspense>
        </div>
      </section>

      <section className="mt-16">
        <Reveal>
          <CtaBanner
            title="Punya kabar atau ingin berkolaborasi?"
            description="Sampaikan informasi kegiatan, undangan, atau peluang kemitraan kepada tim Yayasan Mitra Innhofarm Nusantara."
            primary={{ href: "/kontak", label: "Hubungi Kami" }}
            secondary={{ href: "/dokumentasi", label: "Lihat Dokumentasi" }}
          />
        </Reveal>
      </section>
      </div>
    </>
  );
}
