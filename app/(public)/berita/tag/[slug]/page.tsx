import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { collectionPageJsonLd, serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { POSTS_PER_PAGE, getPosts, getTagBySlug, getTags } from "@/lib/wp";
import { buildArchiveMetadata } from "@/lib/wp/seo";
import { TaxonomyArchive } from "../../_components/taxonomy-archive";

export const ensureStatic = "navigation";

const PLACEHOLDER_SLUG = "__placeholder__";

export async function generateStaticParams() {
  const tags = await getTags();
  if (tags.length === 0) return [{ slug: PLACEHOLDER_SLUG }];
  return tags.map((tag) => ({ slug: tag.slug }));
}

export async function generateMetadata(
  props: PageProps<"/berita/tag/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const tag = await getTagBySlug(slug);
  if (!tag) {
    return {
      title: "Tagar tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }
  return buildArchiveMetadata({
    title: `Tagar #${tag.name}`,
    description:
      tag.description ||
      `Kumpulan berita dengan tagar ${tag.name} dari ${siteConfig.name}.`,
    path: `/berita/tag/${tag.slug}`,
  });
}

export default async function TagDetailPage(
  props: PageProps<"/berita/tag/[slug]">,
) {
  const { slug } = await props.params;
  const tag = await getTagBySlug(slug);
  if (!tag) notFound();

  const description =
    tag.description ||
    `Kumpulan berita dengan tagar ${tag.name} dari ${siteConfig.name}.`;
  const basePath = `/berita/tag/${tag.slug}`;
  const { posts, page, total, totalPages } = await getPosts({
    tagSlug: tag.slug,
    perPage: POSTS_PER_PAGE,
  });

  const jsonLd = collectionPageJsonLd({
    name: `Tagar #${tag.name} — ${siteConfig.name}`,
    description,
    path: basePath,
    items: posts.map((post) => ({ name: post.title, path: post.link })),
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Berita", path: "/berita" },
      { name: `#${tag.name}`, path: basePath },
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
        title={`#${tag.name}`}
        description={description}
        total={total}
        posts={posts}
        page={page}
        totalPages={totalPages}
        basePath={basePath}
        crumbs={[
          { label: "Beranda", href: "/" },
          { label: "Berita", href: "/berita" },
          { label: `#${tag.name}` },
        ]}
        emptyDescription={`Belum ada berita dengan tagar ${tag.name}.`}
      />
    </>
  );
}
