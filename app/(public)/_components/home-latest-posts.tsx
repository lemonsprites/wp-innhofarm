import { EmptyState } from "@/components/empty-state";
import { PostGrid } from "@/components/post-grid";
import { getPosts } from "@/lib/wp";

/**
 * Server Component. getPosts() memakai 'use cache' sehingga section ini
 * masuk ke static shell dan diperbarui lewat webhook revalidate.
 */
export async function HomeLatestPosts() {
  const { posts } = await getPosts({ perPage: 6 });

  if (posts.length === 0) {
    return (
      <EmptyState
        title="Belum ada berita"
        description="Berita yang dipublikasikan di WordPress akan muncul di sini."
      />
    );
  }

  return <PostGrid posts={posts} priorityCount={3} />;
}
