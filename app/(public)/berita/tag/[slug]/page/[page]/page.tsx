import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { collectionPageJsonLd, serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { POSTS_PER_PAGE, getPosts, getTagBySlug, getTags } from "@/lib/wp";
import { buildArchiveMetadata } from "@/lib/wp/seo";
import { TaxonomyArchive } from "../../../../_components/taxonomy-archive";

export const ensureStatic = "navigation";

const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const tags = await getTags();
  const params: Array<{ slug: string; page: string }> = [];
  for (const tag of tags) {
    const totalPages = Math.ceil(tag.count / POSTS_PER_PAGE);
    for (let page = 2; page <= totalPages; page += 1) {
      params.push({ slug: tag.slug, page: String(page) });
    }
  }
  return params.length > 0 ? params : [{ slug: PLACEHOLDER, page: PLACEHOLDER }];
}

async function resolveArchive(slug: string, pageParam: string) {
  const tag = await getTagBySlug(slug);
  if (!tag) return null;
  const page = Number.parseInt(pageParam, 10);
  if (!Number.isFinite(page) || page < 2 || String(page) !== pageParam) {
    return null;
  }
  const totalPages = Math.max(1, Math.ceil(tag.count / POSTS_PER_PAGE));
  if (page > totalPages) return null;
  return { tag, page, totalPages };
}

export async function generateMetadata(
  props: PageProps<"/berita/tag/[slug]/page/[page]">,
): Promise<Metadata> {
  const { slug, page: pageParam } = await props.params;
  const data = await resolveArchive(slug, pageParam);
  if (!data) {
    return {
      title: "Halaman tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }
  const { tag, page } = data;
  return buildArchiveMetadata({
    title: `Tagar #${tag.name} — Halaman ${page}`,
    description:
      tag.description ||
      `Kumpulan berita dengan tagar ${tag.name} dari ${siteConfig.name}.`,
    path: `/berita/tag/${tag.slug}/page/${page}`,
    noindex: true,
  });
}

export default async function TagPagedPage(
  props: PageProps<"/berita/tag/[slug]/page/[page]">,
) {
  const { slug, page: pageParam } = await props.params;
  const data = await resolveArchive(slug, pageParam);
  if (!data) notFound();

  const { tag, page, totalPages } = data;
  const description =
    tag.description ||
    `Kumpulan berita dengan tagar ${tag.name} dari ${siteConfig.name}.`;
  const basePath = `/berita/tag/${tag.slug}`;
  const { posts, total } = await getPosts({
    tagSlug: tag.slug,
    page,
    perPage: POSTS_PER_PAGE,
  });

  const jsonLd = collectionPageJsonLd({
    name: `Tagar #${tag.name} — Halaman ${page} — ${siteConfig.name}`,
    description,
    path: `${basePath}/page/${page}`,
    items: posts.map((post) => ({ name: post.title, path: post.link })),
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Berita", path: "/berita" },
      { name: `#${tag.name}`, path: basePath },
      { name: `Halaman ${page}`, path: `${basePath}/page/${page}` },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <TaxonomyArchive
        eyebrow="Tagar"
        title={`#${tag.name} — Halaman ${page}`}
        description={description}
        total={total}
        posts={posts}
        page={page}
        totalPages={totalPages}
        basePath={basePath}
        crumbs={[
          { label: "Beranda", href: "/" },
          { label: "Berita", href: "/berita" },
          { label: `#${tag.name}`, href: basePath },
          { label: `Halaman ${page}` },
        ]}
        emptyDescription={`Belum ada berita dengan tagar ${tag.name}.`}
      />
    </>
  );
}
