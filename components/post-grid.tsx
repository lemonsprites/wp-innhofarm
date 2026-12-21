import { Reveal } from "@/components/motion/reveal";
import { PostCard } from "@/components/post-card";
import type { WpPost } from "@/lib/wp";

interface PostGridProps {
  posts: WpPost[];
  /** Jumlah kartu pertama yang gambarnya diprioritaskan (LCP). */
  priorityCount?: number;
}

export function PostGrid({ posts, priorityCount = 0 }: PostGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, index) => (
        <Reveal
          key={post.id}
          delay={Math.min(index, 5) * 0.05}
          className="h-full"
        >
          <PostCard post={post} priority={index < priorityCount} />
        </Reveal>
      ))}
    </div>
  );
}
