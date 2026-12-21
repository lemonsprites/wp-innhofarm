import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleSkeleton } from "@/components/skeletons";
import { getAgendaBySlug, getAgendaEntries } from "@/lib/wp";
import { buildAgendaMetadata } from "@/lib/wp/seo";
import { AgendaArticle } from "./_components/agenda-article";

export const ensureStatic = "navigation";

/** Placeholder agar generateStaticParams tidak kosong (validasi Cache Components). */
const PLACEHOLDER_SLUG = "__placeholder__";

export async function generateStaticParams() {
  const entries = await getAgendaEntries();
  if (entries.length === 0) {
    return [{ slug: PLACEHOLDER_SLUG }];
  }
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata(
  props: PageProps<"/agenda/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const item = await getAgendaBySlug(slug);
  if (!item) {
    return {
      title: "Agenda tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }
  return buildAgendaMetadata(item);
}

export default function AgendaDetailPage(
  props: PageProps<"/agenda/[slug]">,
) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <AgendaArticle params={props.params} />
    </Suspense>
  );
}
