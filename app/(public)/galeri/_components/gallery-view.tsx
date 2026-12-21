import { EmptyState } from "@/components/empty-state";
import { GalleryGrid } from "@/components/gallery-grid";
import { Pagination } from "@/components/pagination";
import { getGalleryImages } from "@/lib/wp";

export async function GalleryView({ page }: { page: number }) {
  const { images, totalPages, total } = await getGalleryImages({ page });

  if (images.length === 0) {
    return (
      <EmptyState
        title={page > 1 ? "Halaman tidak ditemukan" : "Galeri belum berisi foto"}
        description={
          page > 1
            ? "Halaman ini kosong atau sudah melewati jumlah foto yang tersedia."
            : "Unggah foto melalui Media Library WordPress (bukan disisipkan ke konten) agar tampil di galeri."
        }
        actionHref={page > 1 ? "/galeri" : undefined}
        actionLabel={page > 1 ? "Ke halaman pertama" : undefined}
      />
    );
  }

  return (
    <div>
      <p className="mb-5 text-sm text-stone-600">{total} foto</p>
      <GalleryGrid images={images} />
      <Pagination
        page={page}
        totalPages={totalPages}
        basePath="/galeri"
        variant="path"
      />
    </div>
  );
}
