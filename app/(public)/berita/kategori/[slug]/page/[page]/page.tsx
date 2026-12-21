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
import { CategoryFilter } from "../../../../_components/category-filter";
import { TaxonomyArchive } from "../../../../_components/taxonomy-archive";

export const ensureStatic = "navigation";

const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const categories = await getCategories();
  const params: Array<{ slug: string; page: string }> = [];
  for (const category of categories) {
    const totalPages = Math.ceil(category.count / POSTS_PER_PAGE);
    for (let page = 2; page <= totalPages; page += 1) {
      params.push({ slug: category.slug, page: String(page) });
    }
  }
  return params.length > 0 ? params : [{ slug: PLACEHOLDER, page: PLACEHOLDER }];
}

async function resolveArchive(slug: string, pageParam: string) {
  const category = await getCategoryBySlug(slug);
  if (!category) return null;
  const page = Number.parseInt(pageParam, 10);
  if (!Number.isFinite(page) || page < 2 || String(page) !== pageParam) {
    return null;
  }
  const totalPages = Math.max(1, Math.ceil(category.count / POSTS_PER_PAGE));
  if (page > totalPages) return null;
  return { category, page, totalPages };
}

export async function generateMetadata(
  props: PageProps<"/berita/kategori/[slug]/page/[page]">,
): Promise<Metadata> {
  const { slug, page: pageParam } = await props.params;
  const data = await resolveArchive(slug, pageParam);
  if (!data) {
    return {
      title: "Halaman tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }
  const { category, page } = data;
  return buildArchiveMetadata({
    title: `Berita ${category.name} — Halaman ${page}`,
    description:
      category.description ||
      `Kumpulan berita kategori ${category.name} dari ${siteConfig.name}.`,
    path: `/berita/kategori/${category.slug}/page/${page}`,
    noindex: true,
  });
}

export default async function KategoriPagedPage(
  props: PageProps<"/berita/kategori/[slug]/page/[page]">,
) {
  const { slug, page: pageParam } = await props.params;
  const data = await resolveArchive(slug, pageParam);
  if (!data) notFound();

  const { category, page, totalPages } = data;
  const description =
    category.description ||
    `Kumpulan berita kategori ${category.name} dari ${siteConfig.name}.`;
  const basePath = `/berita/kategori/${category.slug}`;
  const { posts, total } = await getPosts({
    categorySlug: category.slug,
    page,
    perPage: POSTS_PER_PAGE,
  });

  const jsonLd = collectionPageJsonLd({
    name: `Berita ${category.name} — Halaman ${page} — ${siteConfig.name}`,
    description,
    path: `${basePath}/page/${page}`,
    items: posts.map((post) => ({ name: post.title, path: post.link })),
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Berita", path: "/berita" },
      { name: "Kategori", path: "/berita/kategori" },
      { name: category.name, path: basePath },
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
        eyebrow="Kategori"
        title={`${category.name} — Halaman ${page}`}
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
          { label: category.name, href: basePath },
          { label: `Halaman ${page}` },
        ]}
        emptyDescription={`Belum ada berita pada kategori ${category.name}.`}
      >
        <CategoryFilter activeSlug={category.slug} allHref="/berita" />
      </TaxonomyArchive>
    </>
  );
}
