import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { WpPost } from "@/lib/wp";

interface PostCardProps {
  post: WpPost;
  priority?: boolean;
}

function PlaceholderArt() {
  return (
    <div className="flex h-full items-center justify-center bg-emerald-50">
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-10 w-10 text-emerald-600/70"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21v-7m0 0c0-3.5 2.5-6 7-6 0 3.5-2.5 6-7 6Zm0 0c0-3.5-2.5-6-7-6 0 3.5 2.5 6 7 6Z"
        />
      </svg>
    </div>
  );
}

export function PostCard({ post, priority = false }: PostCardProps) {
  const category = post.categories[0];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-stone-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
      <div className="relative aspect-[16/10] overflow-hidden bg-emerald-50">
        {post.image ? (
          <Image
            src={post.image.url}
            alt={post.image.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <PlaceholderArt />
        )}

        {category ? (
          <span className="absolute left-3 top-3 rounded-sm border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-medium text-emerald-800 shadow-sm">
            {category.name}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.author ? (
            <>
              <span aria-hidden>·</span>
              <Link
                href={post.author.link}
                className="relative z-10 font-medium text-stone-600 transition-colors hover:text-emerald-700"
              >
                {post.author.name}
              </Link>
            </>
          ) : null}
        </p>

        <h3 className="text-lg font-semibold leading-snug tracking-tight text-stone-900">
          <Link
            href={post.link}
            className="focus:outline-none focus-visible:underline"
          >
            {/* Stretched link: seluruh kartu bisa diklik */}
            <span className="absolute inset-0" aria-hidden />
            {post.title}
          </Link>
        </h3>

        {post.excerpt ? (
          <p className="line-clamp-3 text-sm leading-6 text-stone-600">
            {post.excerpt}
          </p>
        ) : null}

        <span
          aria-hidden
          className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-emerald-700"
        >
          Baca selengkapnya <span>→</span>
        </span>
      </div>
    </article>
  );
}
