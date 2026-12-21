import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAuthorBio } from "@/lib/authors";
import { POSTS_PER_PAGE, getAuthorBySlug, getAuthors, getPosts } from "@/lib/wp";
import { buildArchiveMetadata } from "@/lib/wp/seo";
import { AuthorArchive } from "../../../_components/author-archive";

export const ensureStatic = "navigation";

const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const authors = await getAuthors();
  const params: Array<{ slug: string; page: string }> = [];

  for (const author of authors) {
    try {
      const { total } = await getPosts({
        authorId: author.id,
        perPage: POSTS_PER_PAGE,
      });
      const totalPages = Math.ceil(total / POSTS_PER_PAGE);
      for (let page = 2; page <= totalPages; page += 1) {
        params.push({ slug: author.slug, page: String(page) });
      }
    } catch (error) {
      console.warn(`[wp] Gagal menghitung halaman penulis ${author.slug}:`, error);
    }
  }

  return params.length > 0 ? params : [{ slug: PLACEHOLDER, page: PLACEHOLDER }];
}

async function resolveArchive(slug: string, pageParam: string) {
  const author = await getAuthorBySlug(slug);
  if (!author) return null;

  const page = Number.parseInt(pageParam, 10);
  if (!Number.isFinite(page) || page < 2 || String(page) !== pageParam) {
    return null;
  }

  const result = await getPosts({
    authorId: author.id,
    page,
    perPage: POSTS_PER_PAGE,
  });
  if (result.totalPages < page) return null;

  return { author, ...result };
}

export async function generateMetadata(
  props: PageProps<"/penulis/[slug]/page/[page]">,
): Promise<Metadata> {
  const { slug, page: pageParam } = await props.params;
  const data = await resolveArchive(slug, pageParam);
  if (!data) {
    return {
      title: "Halaman tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }

  return buildArchiveMetadata({
    title: `${data.author.name} — Halaman ${data.page}`,
    description: getAuthorBio(data.author),
    path: `${data.author.link}/page/${data.page}`,
    noindex: true,
  });
}

export default async function PenulisPagedPage(
  props: PageProps<"/penulis/[slug]/page/[page]">,
) {
  const { slug, page: pageParam } = await props.params;
  const data = await resolveArchive(slug, pageParam);
  if (!data) notFound();

  return (
    <AuthorArchive
      author={data.author}
      posts={data.posts}
      page={data.page}
      total={data.total}
      totalPages={data.totalPages}
      basePath={data.author.link}
    />
  );
}
