import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { DOKUMENTASI_PER_PAGE, getDokumentasiTotalPages } from "@/lib/wp";
import { DokumentasiList } from "../../_components/dokumentasi-list";

/** Halaman paginasi memakai path static (bukan ?page=) agar tetap ISR. */
export const ensureStatic = "navigation";

const PLACEHOLDER_PAGE = "__placeholder__";

export const metadata: Metadata = {
  title: "Dokumentasi",
  robots: { index: false, follow: true },
};

export async function generateStaticParams() {
  const totalPages = await getDokumentasiTotalPages(DOKUMENTASI_PER_PAGE);
  if (totalPages <= 1) {
    return [{ page: PLACEHOLDER_PAGE }];
  }
  return Array.from({ length: totalPages - 1 }, (_, index) => ({
    page: String(index + 2),
  }));
}

export default async function DokumentasiPagedPage(
  props: PageProps<"/dokumentasi/page/[page]">,
) {
  const { page: pageParam } = await props.params;
  const page = Number.parseInt(pageParam, 10);
  if (!Number.isFinite(page) || page < 2 || String(page) !== pageParam) {
    notFound();
  }

  const totalPages = await getDokumentasiTotalPages(DOKUMENTASI_PER_PAGE);
  if (page > totalPages) notFound();

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Dokumentasi", href: "/dokumentasi" },
          { label: `Halaman ${page}` },
        ]}
        eyebrow="Dokumentasi"
        title={`Catatan & dokumentasi kegiatan — Halaman ${page}`}
        description="Kumpulan dokumentasi kegiatan, program, dan momen penting Yayasan Mitra Innhofarm Nusantara."
      />
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <DokumentasiList page={page} />
      </div>
    </>
  );
}
