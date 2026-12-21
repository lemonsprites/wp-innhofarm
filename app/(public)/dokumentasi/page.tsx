import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { DokumentasiList } from "./_components/dokumentasi-list";

export const metadata: Metadata = {
  title: "Dokumentasi",
  description:
    "Catatan, liputan, dan dokumentasi kegiatan Yayasan Mitra Innhofarm Nusantara.",
};

export default function DokumentasiPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <PageHeader
        eyebrow="Dokumentasi"
        title="Catatan & dokumentasi kegiatan"
        description="Kumpulan dokumentasi kegiatan, program, dan momen penting Yayasan Mitra Innhofarm Nusantara."
      />
      <div className="mt-8">
        <DokumentasiList page={1} />
      </div>
    </div>
  );
}
