import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleSkeleton } from "@/components/skeletons";
import { getVideoBySlug, getVideoEntries } from "@/lib/wp";
import { buildVideoMetadata } from "@/lib/wp/seo";
import { VideoArticle } from "./_components/video-article";

export const ensureStatic = "navigation";

/** Placeholder agar generateStaticParams tidak kosong (validasi Cache Components). */
const PLACEHOLDER_SLUG = "__placeholder__";

export async function generateStaticParams() {
  const entries = await getVideoEntries();
  if (entries.length === 0) {
    return [{ slug: PLACEHOLDER_SLUG }];
  }
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata(
  props: PageProps<"/video/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const video = await getVideoBySlug(slug);
  if (!video) {
    return {
      title: "Video tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }
  return buildVideoMetadata(video);
}

export default function VideoDetailPage(props: PageProps<"/video/[slug]">) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <VideoArticle params={props.params} />
    </Suspense>
  );
}
