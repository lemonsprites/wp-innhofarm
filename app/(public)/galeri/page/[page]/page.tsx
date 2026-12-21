import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { GALLERY_PER_PAGE, getGalleryTotalPages } from "@/lib/wp";
import { GalleryView } from "../../_components/gallery-view";

export const ensureStatic = "navigation";

const PLACEHOLDER_PAGE = "__placeholder__";

export const metadata: Metadata = {
  title: "Galeri",
  robots: { index: false, follow: true },
};

export async function generateStaticParams() {
  const totalPages = await getGalleryTotalPages(GALLERY_PER_PAGE);
  if (totalPages <= 1) {
    return [{ page: PLACEHOLDER_PAGE }];
  }
  return Array.from({ length: totalPages - 1 }, (_, index) => ({
    page: String(index + 2),
  }));
}

export default async function GaleriPagedPage(
  props: PageProps<"/galeri/page/[page]">,
) {
  const { page: pageParam } = await props.params;
  const page = Number.parseInt(pageParam, 10);
  if (!Number.isFinite(page) || page < 2 || String(page) !== pageParam) {
    notFound();
  }

  const totalPages = await getGalleryTotalPages(GALLERY_PER_PAGE);
  if (page > totalPages) notFound();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <PageHeader
        eyebrow="Galeri"
        title={`Potret kegiatan kami — Halaman ${page}`}
        description="Kumpulan foto kegiatan dan program Yayasan Mitra Innhofarm Nusantara."
      />
      <div className="mt-8">
        <GalleryView page={page} />
      </div>
    </div>
  );
}
