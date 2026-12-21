import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { GalleryView } from "./_components/gallery-view";

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Dokumentasi foto kegiatan Yayasan Mitra Innhofarm Nusantara.",
};

export default function GaleriPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <PageHeader
        eyebrow="Galeri"
        title="Potret kegiatan kami"
        description="Kumpulan foto kegiatan dan program Yayasan Mitra Innhofarm Nusantara."
      />
      <div className="mt-8">
        <GalleryView page={1} />
      </div>
    </div>
  );
}
