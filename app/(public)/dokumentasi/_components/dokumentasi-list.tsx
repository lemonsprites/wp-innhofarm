import { DokumentasiGrid } from "@/components/dokumentasi-grid";
import { EmptyState } from "@/components/empty-state";
import { Pagination } from "@/components/pagination";
import { getDokumentasiList } from "@/lib/wp";

export async function DokumentasiList({ page }: { page: number }) {
  const { items, totalPages, total } = await getDokumentasiList({ page });

  if (items.length === 0) {
    return (
      <EmptyState
        title={page > 1 ? "Halaman tidak ditemukan" : "Belum ada dokumentasi"}
        description={
          page > 1
            ? "Halaman ini kosong atau sudah melewati jumlah dokumentasi yang tersedia."
            : "Dokumentasi kegiatan yang dipublikasikan di WordPress akan tampil di sini."
        }
        actionHref={page > 1 ? "/dokumentasi" : undefined}
        actionLabel={page > 1 ? "Ke halaman pertama" : undefined}
      />
    );
  }

  return (
    <div>
      <p className="mb-5 text-sm text-stone-600">{total} dokumentasi</p>
      <DokumentasiGrid items={items} priorityCount={3} />
      <Pagination
        page={page}
        totalPages={totalPages}
        basePath="/dokumentasi"
        variant="path"
      />
    </div>
  );
}
