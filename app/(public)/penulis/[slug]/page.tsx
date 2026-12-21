import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { POSTS_PER_PAGE, getAuthorBySlug, getAuthors, getPosts } from "@/lib/wp";
import { buildAuthorMetadata } from "@/lib/wp/seo";
import { AuthorArchive } from "../_components/author-archive";

export const ensureStatic = "navigation";

const PLACEHOLDER_SLUG = "__placeholder__";

export async function generateStaticParams() {
  const authors = await getAuthors();
  if (authors.length === 0) return [{ slug: PLACEHOLDER_SLUG }];
  return authors.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata(
  props: PageProps<"/penulis/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const author = await getAuthorBySlug(slug);
  if (!author) {
    return {
      title: "Penulis tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }
  return buildAuthorMetadata(author);
}

export default async function PenulisDetailPage(
  props: PageProps<"/penulis/[slug]">,
) {
  const { slug } = await props.params;
  const author = await getAuthorBySlug(slug);
  if (!author) notFound();

  const { posts, page, total, totalPages } = await getPosts({
    authorId: author.id,
    perPage: POSTS_PER_PAGE,
  });

  return (
    <AuthorArchive
      author={author}
      posts={posts}
      page={page}
      total={total}
      totalPages={totalPages}
      basePath={author.link}
    />
  );
}
