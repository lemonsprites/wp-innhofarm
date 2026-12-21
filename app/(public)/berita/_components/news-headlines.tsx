import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { WpPost } from "@/lib/wp/types";

interface NewsHeadlinesProps {
  posts: WpPost[];
}

/** Daftar sub berita / headline pendamping di samping slideshow utama. */
export function NewsHeadlines({ posts }: NewsHeadlinesProps) {
  if (posts.length === 0) return null;

  return (
    <aside className="flex h-full flex-col rounded-sm border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start justify-between gap-3 border-b border-stone-200 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Headline Lainnya
          </p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-stone-900">
            Kabar terkini
          </h2>
        </div>
        <span
          aria-hidden
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-emerald-50 text-xs font-semibold text-emerald-700"
        >
          {String(posts.length).padStart(2, "0")}
        </span>
      </div>

      <ul className="flex flex-1 flex-col divide-y divide-stone-200">
        {posts.map((post) => {
          const category = post.categories[0];
          return (
            <li key={post.id} className="flex-1">
              <Link
                href={post.link}
                className="group flex h-full items-start gap-4 py-4 focus:outline-none focus-visible:underline"
              >
                <div className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-sm bg-stone-100 sm:w-28">
                  {post.image ? (
                    <Image
                      src={post.image.url}
                      alt={post.image.alt}
                      fill
                      sizes="112px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full bg-emerald-50" />
                  )}
                </div>

                <div className="min-w-0">
                  {category ? (
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700">
                      {category.name}
                    </p>
                  ) : null}
                  <h3 className="mt-1 text-sm font-semibold leading-snug tracking-tight text-stone-900 transition-colors group-hover:text-emerald-800 sm:text-[0.95rem]">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-stone-500">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href="#semua-berita"
        className="mt-2 inline-flex items-center gap-2 border-t border-stone-200 pt-4 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
      >
        Lihat semua berita <span aria-hidden>↓</span>
      </Link>
    </aside>
  );
}
