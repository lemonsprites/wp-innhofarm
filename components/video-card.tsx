import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { WpVideo } from "@/lib/wp";
import { VideoFrame } from "./video-frame";

interface VideoCardProps {
  video: WpVideo;
  priority?: boolean;
}

/** Kartu Reels/Story untuk daftar video dan section beranda. */
export function VideoCard({ video, priority = false }: VideoCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-stone-200 border-t-2 border-t-gold bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
      <VideoFrame video={video} priority={priority} />

      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-xs text-stone-500">
          <time dateTime={video.date}>{formatDate(video.date)}</time>
        </p>

        <h3 className="text-lg font-semibold leading-snug tracking-tight text-stone-900">
          <Link
            href={video.link}
            className="transition-colors hover:text-emerald-700 focus:outline-none focus-visible:underline"
          >
            {video.title}
          </Link>
        </h3>

        {video.excerpt ? (
          <p className="line-clamp-3 text-sm leading-6 text-stone-600">
            {video.excerpt}
          </p>
        ) : null}

        <Link
          href={video.link}
          className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
        >
          Lihat detail <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}
