import { EmptyState } from "@/components/empty-state";
import { Reveal } from "@/components/motion/reveal";
import { Pagination } from "@/components/pagination";
import { VideoCard } from "@/components/video-card";
import type { WpVideoListResult } from "@/lib/wp";

interface VideoArchiveProps {
  result: WpVideoListResult;
  page: number;
  /** Path halaman 1, mis. "/video/galeri". */
  basePath?: string;
}

/** Grid video Reels/Story + paginasi path-based. */
export function VideoArchive({
  result,
  page,
  basePath = "/video/galeri",
}: VideoArchiveProps) {
  if (result.items.length === 0) {
    return (
      <EmptyState
        title={page > 1 ? "Halaman tidak ditemukan" : "Belum ada video"}
        description={
          page > 1
            ? "Halaman ini kosong atau sudah melewati jumlah video yang tersedia."
            : "Video kegiatan yang dipublikasikan di WordPress akan tampil di sini."
        }
        actionHref={page > 1 ? basePath : undefined}
        actionLabel={page > 1 ? "Ke halaman pertama" : undefined}
      />
    );
  }

  return (
    <div>
      <p className="mb-5 text-sm text-stone-600">{result.total} video</p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {result.items.map((video, index) => (
          <Reveal
            key={video.id}
            delay={Math.min(index, 5) * 0.05}
            className="h-full"
          >
            <VideoCard video={video} priority={index < 3} />
          </Reveal>
        ))}
      </div>

      <Pagination
        page={page}
        totalPages={result.totalPages}
        basePath={basePath}
        variant="path"
      />
    </div>
  );
}
