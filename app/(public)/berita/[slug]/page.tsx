import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleSkeleton } from "@/components/skeletons";
import { getPostBySlug, getPostEntries } from "@/lib/wp";
import { buildPostMetadata } from "@/lib/wp/seo";
import { PostArticle } from "./_components/post-article";

/**
 * Tunggu hasil render lengkap untuk slug yang belum diprerender, sehingga
 * slug tidak dikenal langsung mendapat HTTP 404 yang benar (bukan soft-404
 * dari App Shell). Semua data di route ini berasal dari `'use cache'`.
 */
export const ensureStatic = "navigation";

/**
 * Cache Components mewajibkan generateStaticParams mengembalikan minimal satu
 * param untuk validasi build. Placeholder ini akan berakhir di notFound().
 */
const PLACEHOLDER_SLUG = "__placeholder__";

/**
 * Prerender berita yang sudah ada saat build. Slug baru di luar daftar ini
 * tetap dilayani lewat App Shell + upgrade ISR (Partial Prefetching).
 */
export async function generateStaticParams() {
  const entries = await getPostEntries();
  if (entries.length === 0) {
    return [{ slug: PLACEHOLDER_SLUG }];
  }
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata(
  props: PageProps<"/berita/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Berita tidak ditemukan" };
  return buildPostMetadata(post);
}

export default function BeritaDetailPage(props: PageProps<"/berita/[slug]">) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <PostArticle params={props.params} />
    </Suspense>
  );
}
