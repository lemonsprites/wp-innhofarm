import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { buildArchiveMetadata } from "@/lib/wp/seo";
import { DokumentasiList } from "./_components/dokumentasi-list";

const DESCRIPTION =
  "Catatan, liputan, dan dokumentasi kegiatan Yayasan Mitra Innhofarm Nusantara.";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Dokumentasi",
  description: DESCRIPTION,
  path: "/dokumentasi",
});

export default function DokumentasiPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Dokumentasi" },
        ]}
        eyebrow="Dokumentasi"
        title="Catatan & dokumentasi kegiatan"
        description="Kumpulan dokumentasi kegiatan, program, dan momen penting Yayasan Mitra Innhofarm Nusantara."
      />
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <DokumentasiList page={1} />
      </div>
    </>
  );
}
