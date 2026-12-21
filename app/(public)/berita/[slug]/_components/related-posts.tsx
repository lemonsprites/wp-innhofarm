import { PostCard } from "@/components/post-card";
import { getPosts } from "@/lib/wp";
import type { WpPost } from "@/lib/wp/types";

interface RelatedPostsProps {
  currentId: number;
  /** Utamakan berita dari kategori yang sama, lalu lengkapi dari berita terbaru. */
  categorySlug?: string;
}

export async function RelatedPosts({
  currentId,
  categorySlug,
}: RelatedPostsProps) {
  let related: WpPost[] = [];

  if (categorySlug) {
    const { posts } = await getPosts({ perPage: 6, categorySlug });
    related = posts.filter((post) => post.id !== currentId);
  }

  if (related.length < 2) {
    const { posts } = await getPosts({ perPage: 6 });
    for (const post of posts) {
      if (post.id === currentId) continue;
      if (related.some((item) => item.id === post.id)) continue;
      related.push(post);
      if (related.length >= 2) break;
    }
  }

  related = related.slice(0, 2);
  if (related.length === 0) return null;

  return (
    <section className="mt-14 border-t border-stone-200 pt-10">
      <h2 className="text-xl font-semibold tracking-tight text-stone-900">
        Berita terkait
      </h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {related.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
