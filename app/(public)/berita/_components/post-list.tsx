import { EmptyState } from "@/components/empty-state";
import { Pagination } from "@/components/pagination";
import { PostGrid } from "@/components/post-grid";
import { getPosts } from "@/lib/wp";

type SearchParams = PageProps<"/berita">["searchParams"];

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/**
 * Bagian dinamis dari halaman /berita: membaca searchParams `page` lalu
 * mengambil daftar berita (ter-cache). Dirender di dalam <Suspense>.
 */
export async function BeritaPostList({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const pageParam = firstValue(params.page);

  const parsedPage = Number.parseInt(pageParam ?? "1", 10);
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const { posts, totalPages } = await getPosts({ page });

  if (posts.length === 0) {
    const outOfRange = page > 1;

    return (
      <EmptyState
        title={outOfRange ? "Halaman tidak ditemukan" : "Belum ada berita"}
        description={
          outOfRange
            ? "Halaman ini kosong atau sudah melewati jumlah berita yang tersedia."
            : "Berita yang dipublikasikan di WordPress akan muncul di sini."
        }
        actionHref={outOfRange ? "/berita" : undefined}
        actionLabel={outOfRange ? "Lihat semua berita" : undefined}
      />
    );
  }

  return (
    <div>
      <PostGrid posts={posts} priorityCount={3} />

      <Pagination page={page} totalPages={totalPages} basePath="/berita" />
    </div>
  );
}
