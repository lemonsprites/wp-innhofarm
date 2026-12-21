import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { VideoThumbnail } from "@/components/video-thumbnail";
import { hasVideoThumbnail } from "@/lib/video";
import { getVideoList } from "@/lib/wp";

/** Strip Reels/Story vertikal ringkas di beranda (maks. 3, tersembunyi bila kosong). */
export async function HomeVideo() {
  const { items } = await getVideoList({ page: 1, perPage: 3 });
  if (items.length === 0) return null;

  return (
    <section className="border-y border-stone-200 bg-stone-100">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <SectionHeading
          compact
          eyebrow="Video"
          title="Reels & story kegiatan"
          description="Cuplikan singkat kegiatan dan program dalam format vertikal."
          action={
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/video"
                className="text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
              >
                Tonton Mode Reels →
              </Link>
              <Link
                href="/video/galeri"
                className="text-sm font-medium text-stone-600 transition-colors hover:text-emerald-800"
              >
                Galeri Video →
              </Link>
            </div>
          }
        />

        <div className="mt-6 flex flex-wrap justify-center gap-3 sm:gap-4">
          {items.map((video) => {
            const showThumbnail = hasVideoThumbnail(video);
            return (
              <Link
                key={video.id}
                href={video.link}
                aria-label={`Buka video: ${video.title}`}
                className="group relative w-36 shrink-0 overflow-hidden rounded-sm bg-emerald-950 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 sm:w-44"
              >
                <div className="relative aspect-[9/16]">
                  {showThumbnail ? (
                    <VideoThumbnail
                      video={video}
                      alt={video.image?.alt ?? video.title}
                      sizes="(min-width: 640px) 176px, 144px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-emerald-900 to-emerald-950" />
                  )}
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/20 to-transparent"
                  />
                  <span className="absolute left-1/2 top-1/2 inline-flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-stone-900 shadow-sm transition-transform duration-200 group-hover:scale-105">
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="ml-0.5 h-4 w-4"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-3">
                    <p className="line-clamp-2 text-xs font-semibold leading-4 text-white">
                      {video.title}
                    </p>
                    {video.duration ? (
                      <p className="mt-1 text-[10px] text-emerald-100/75">
                        {video.duration}
                      </p>
                    ) : null}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
