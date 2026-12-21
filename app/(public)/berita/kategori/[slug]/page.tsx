import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { collectionPageJsonLd, serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import {
  POSTS_PER_PAGE,
  getCategories,
  getCategoryBySlug,
  getPosts,
} from "@/lib/wp";
import { buildArchiveMetadata } from "@/lib/wp/seo";
import { CategoryFilter } from "../../_components/category-filter";
import { TaxonomyArchive } from "../../_components/taxonomy-archive";

/**
 * Tunggu render lengkap untuk slug kategori yang belum diprerender agar slug
 * tidak dikenal langsung 404 (bukan soft-404). Semua data berasal dari cache.
 */
export const ensureStatic = "navigation";

const PLACEHOLDER_SLUG = "__placeholder__";

export async function generateStaticParams() {
  const categories = await getCategories();
  if (categories.length === 0) return [{ slug: PLACEHOLDER_SLUG }];
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata(
  props: PageProps<"/berita/kategori/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const category = await getCategoryBySlug(slug);
  if (!category) {
    return {
      title: "Kategori tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }
  return buildArchiveMetadata({
    title: `Berita ${category.name}`,
    description:
      category.description ||
      `Kumpulan berita kategori ${category.name} dari ${siteConfig.name}.`,
    path: `/berita/kategori/${category.slug}`,
  });
}

export default async function KategoriDetailPage(
  props: PageProps<"/berita/kategori/[slug]">,
) {
  const { slug } = await props.params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const description =
    category.description ||
    `Kumpulan berita kategori ${category.name} dari ${siteConfig.name}.`;
  const basePath = `/berita/kategori/${category.slug}`;
  const { posts, page, total, totalPages } = await getPosts({
    categorySlug: category.slug,
    perPage: POSTS_PER_PAGE,
  });

  const jsonLd = collectionPageJsonLd({
    name: `Berita ${category.name} — ${siteConfig.name}`,
    description,
    path: basePath,
    items: posts.map((post) => ({ name: post.title, path: post.link })),
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Berita", path: "/berita" },
      { name: "Kategori", path: "/berita/kategori" },
      { name: category.name, path: basePath },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <TaxonomyArchive
        eyebrow="Kategori"
        title={category.name}
        description={description}
        total={total}
        posts={posts}
        page={page}
        totalPages={totalPages}
        basePath={basePath}
        crumbs={[
          { label: "Beranda", href: "/" },
          { label: "Berita", href: "/berita" },
          { label: "Kategori", href: "/berita/kategori" },
          { label: category.name },
        ]}
        emptyDescription={`Belum ada berita pada kategori ${category.name}.`}
      >
        <CategoryFilter activeSlug={category.slug} allHref="/berita" />
      </TaxonomyArchive>
    </>
  );
}
