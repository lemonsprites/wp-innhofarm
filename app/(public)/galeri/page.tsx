import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { buildArchiveMetadata } from "@/lib/wp/seo";
import { GalleryView } from "./_components/gallery-view";

const DESCRIPTION =
  "Dokumentasi foto kegiatan Yayasan Mitra Innhofarm Nusantara.";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Galeri",
  description: DESCRIPTION,
  path: "/galeri",
});

export default function GaleriPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Galeri" },
        ]}
        eyebrow="Galeri"
        title="Potret kegiatan kami"
        description="Kumpulan foto kegiatan dan program Yayasan Mitra Innhofarm Nusantara."
      />
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <GalleryView page={1} />
      </div>
    </>
  );
}
