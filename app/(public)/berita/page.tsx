import type { Metadata } from "next";
import Image from "next/image";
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

      <section className="relative isolate overflow-hidden border-b border-emerald-900 bg-emerald-950">
        <Image
          src="/images/kegiatan-pameran.jpg"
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
          <Reveal className="mx-auto max-w-3xl text-center">
            <Breadcrumbs
              items={[{ label: "Beranda", href: "/" }, { label: "Berita" }]}
              tone="onDark"
              className="[&_ol]:justify-center"
            />
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Berita
            </p>
            <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Berita &amp; Kegiatan
            </h1>
            <p className="mt-4 text-pretty text-base leading-7 text-emerald-50/90 sm:text-lg">
              Berita, kegiatan, program, dan cerita terbaru dari Yayasan Mitra
              Innhofarm Nusantara.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-100/70">
              <span aria-hidden className="h-px w-8 bg-gold" />
              Portal Berita
            </p>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {spotlightPosts.length > 0 ? (
        <section
          aria-label="Sorotan berita"
          className="grid gap-6 lg:grid-cols-[1.6fr_1fr]"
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
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Arsip
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            Semua Berita
          </h2>
          <Link
            href="/berita/kategori"
            className="mt-3 inline-flex text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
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
