import Link from "next/link";
import { PostCard } from "@/components/post-card";
import { getPosts } from "@/lib/wp";
import type { WpPost, WpTerm } from "@/lib/wp/types";

interface RelatedPostsProps {
  currentId: number;
  /** Utamakan berita dari kategori yang sama, lalu lengkapi dari berita terbaru. */
  categorySlug?: string;
  /** Tagar berita saat ini untuk memberi bobot relevansi tambahan. */
  tags?: WpTerm[];
}

const MAX_RELATED = 3;

async function safeGetPosts(options: {
  perPage?: number;
  categorySlug?: string;
  tagSlug?: string;
}): Promise<WpPost[]> {
  try {
    const { posts } = await getPosts(options);
    return posts;
  } catch (error) {
    console.warn("[wp] Gagal memuat kandidat berita terkait:", error);
    return [];
  }
}

async function selectRelatedPosts(
  currentId: number,
  categorySlug: string | undefined,
  tags: WpTerm[],
): Promise<WpPost[]> {
  try {
    const [latestPosts, categoryPosts, ...tagPostGroups] = await Promise.all([
      safeGetPosts({ perPage: 12 }),
      categorySlug
        ? safeGetPosts({ perPage: 8, categorySlug })
        : Promise.resolve<WpPost[]>([]),
      ...tags.slice(0, 2).map((tag) =>
        safeGetPosts({ perPage: 6, tagSlug: tag.slug }),
      ),
    ]);

    const candidates = new Map<number, WpPost>();
    for (const post of [
      ...latestPosts,
      ...categoryPosts,
      ...tagPostGroups.flat(),
    ]) {
      if (post.id !== currentId) candidates.set(post.id, post);
    }

    const tagIds = new Set(tags.map((tag) => tag.id));
    return [...candidates.values()]
      .map((post) => {
        let score = 0;
        if (
          categorySlug &&
          post.categories.some((category) => category.slug === categorySlug)
        ) {
          score += 2;
        }
        score +=
          post.tags.filter((tag) => tagIds.has(tag.id)).length * 3;
        return { post, score };
      })
      .sort(
        (a, b) =>
          b.score - a.score ||
          new Date(b.post.date).getTime() - new Date(a.post.date).getTime(),
      )
      .slice(0, MAX_RELATED)
      .map((item) => item.post);
  } catch (error) {
    console.warn("[wp] Gagal memuat berita terkait:", error);
    return [];
  }
}

export async function RelatedPosts({
  currentId,
  categorySlug,
  tags = [],
}: RelatedPostsProps) {
  const related = await selectRelatedPosts(currentId, categorySlug, tags);
  if (related.length === 0) return null;

  return (
    <section
      aria-label="Berita terkait"
      className="mt-14 border-t border-stone-200 pt-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Baca juga
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-stone-900">
            Berita terkait
          </h2>
        </div>
        <Link
          href="/berita"
          className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
        >
          Semua berita <span aria-hidden>→</span>
        </Link>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
