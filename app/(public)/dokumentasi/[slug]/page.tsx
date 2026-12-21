import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleSkeleton } from "@/components/skeletons";
import { getDokumentasiBySlug, getDokumentasiEntries } from "@/lib/wp";
import { buildDokumentasiMetadata } from "@/lib/wp/seo";
import { DokumentasiArticle } from "./_components/dokumentasi-article";

export const ensureStatic = "navigation";

/** Placeholder agar generateStaticParams tidak kosong (validasi Cache Components). */
const PLACEHOLDER_SLUG = "__placeholder__";

export async function generateStaticParams() {
  const entries = await getDokumentasiEntries();
  if (entries.length === 0) {
    return [{ slug: PLACEHOLDER_SLUG }];
  }
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata(
  props: PageProps<"/dokumentasi/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const item = await getDokumentasiBySlug(slug);
  if (!item) return { title: "Dokumentasi tidak ditemukan" };
  return buildDokumentasiMetadata(item);
}

export default function DokumentasiDetailPage(
  props: PageProps<"/dokumentasi/[slug]">,
) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <DokumentasiArticle params={props.params} />
    </Suspense>
  );
}
