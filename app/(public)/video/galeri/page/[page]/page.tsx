import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { VIDEO_PER_PAGE, getVideoList, getVideoTotalPages } from "@/lib/wp";
import { VideoArchive } from "../../../_components/video-archive";

export const ensureStatic = "navigation";

const PLACEHOLDER_PAGE = "__placeholder__";

export const metadata: Metadata = {
  title: "Galeri Video",
  robots: { index: false, follow: true },
};

export async function generateStaticParams() {
  const totalPages = await getVideoTotalPages(VIDEO_PER_PAGE);
  if (totalPages <= 1) {
    return [{ page: PLACEHOLDER_PAGE }];
  }
  return Array.from({ length: totalPages - 1 }, (_, index) => ({
    page: String(index + 2),
  }));
}

export default async function VideoPagedPage(
  props: PageProps<"/video/galeri/page/[page]">,
) {
  const { page: pageParam } = await props.params;
  const page = Number.parseInt(pageParam, 10);
  if (!Number.isFinite(page) || page < 2 || String(page) !== pageParam) {
    notFound();
  }

  const totalPages = await getVideoTotalPages(VIDEO_PER_PAGE);
  if (page > totalPages) notFound();

  const result = await getVideoList({ page });

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Video", href: "/video" },
          { label: "Galeri Video", href: "/video/galeri" },
          { label: `Halaman ${page}` },
        ]}
        eyebrow="Video"
        title={`Galeri Video — Halaman ${page}`}
        description="Kumpulan video kegiatan, program, dan momen Yayasan Mitra Innhofarm Nusantara dalam tampilan grid."
        imageSrc="/images/kegiatan-pameran.jpg"
      />

      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <VideoArchive result={result} page={page} basePath="/video/galeri" />
      </section>
    </>
  );
}
