import type { Metadata } from "next";
import Link from "next/link";
import { AuthorAvatar } from "@/components/author-avatar";
import { EmptyState } from "@/components/empty-state";
import { Reveal } from "@/components/motion/reveal";
import { PublicPageHero } from "@/components/public-page-hero";
import { getAuthorBio } from "@/lib/authors";
import { collectionPageJsonLd, serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { getAuthors, getPosts } from "@/lib/wp";
import { buildArchiveMetadata } from "@/lib/wp/seo";

const DESCRIPTION =
  "Tim penulis dan redaksi Yayasan Mitra Innhofarm Nusantara yang menyajikan berita, kegiatan, program, dan kabar terbaru yayasan.";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Tim Penulis",
  description: DESCRIPTION,
  path: "/penulis",
});

export default async function PenulisPage() {
  const authors = await getAuthors();
  const authorsWithCounts = await Promise.all(
    authors.map(async (author) => {
      const { total } = await getPosts({ authorId: author.id, perPage: 1 });
      return { author, total };
    }),
  );

  const jsonLd = collectionPageJsonLd({
    name: `Tim Penulis — ${siteConfig.name}`,
    description: DESCRIPTION,
    path: "/penulis",
    items: authorsWithCounts.map(({ author }) => ({
      name: author.name,
      path: author.link,
    })),
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Berita", path: "/berita" },
      { name: "Penulis", path: "/penulis" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <PublicPageHero
        crumbs={[
          { label: "Beranda", href: "/" },
          { label: "Penulis" },
        ]}
        eyebrow="Penulis"
        title="Tim Penulis"
        description={DESCRIPTION}
        imageSrc="/images/kegiatan-diskusi.jpg"
      />

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        {authorsWithCounts.length === 0 ? (
          <EmptyState
            title="Belum ada penulis"
            description="Profil penulis akan tampil di sini setelah akun penulis WordPress terhubung."
            actionHref="/berita"
            actionLabel="Lihat semua berita"
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {authorsWithCounts.map(({ author, total }, index) => (
              <Reveal
                key={author.id}
                delay={index * 0.05}
                className="h-full"
              >
                <article className="flex h-full flex-col gap-4 rounded-sm border border-stone-200 border-t-2 border-t-gold bg-white p-6 shadow-sm sm:flex-row sm:items-start">
                  <AuthorAvatar
                    author={author}
                    size={72}
                    className="border-4 border-white shadow-sm"
                  />
                  <div className="min-w-0">
                    <h2 className="text-lg font-semibold tracking-tight text-stone-900">
                      <Link
                        href={author.link}
                        className="transition-colors hover:text-emerald-700"
                      >
                        {author.name}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-stone-600">
                      {getAuthorBio(author)}
                    </p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
                      {total} berita
                    </p>
                    <Link
                      href={author.link}
                      className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
                    >
                      Lihat profil penulis <span aria-hidden>→</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
