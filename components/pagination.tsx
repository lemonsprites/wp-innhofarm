import Link from "next/link";

export interface PaginationProps {
  page: number;
  totalPages: number;
  basePath: string;
  /** Query tambahan yang dipertahankan, mis. { kategori: "berita" }. */
  query?: Record<string, string | undefined>;
  /**
   * "query" (default): /berita?page=2 (butuh searchParams)
   * "path": /galeri/page/2 (halaman statis/ISR, tanpa searchParams)
   */
  variant?: "query" | "path";
}

function buildHref(
  basePath: string,
  page: number,
  query: Record<string, string | undefined>,
  variant: "query" | "path",
): string {
  if (variant === "path") {
    return page <= 1 ? basePath : `${basePath}/page/${page}`;
  }
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value) params.set(key, value);
  }
  if (page > 1) params.set("page", String(page));
  const queryString = params.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}

function getPageItems(page: number, totalPages: number): Array<number | "ellipsis"> {
  const visible = new Set<number>([1, totalPages, page - 1, page, page + 1]);
  const sorted = [...visible]
    .filter((value) => value >= 1 && value <= totalPages)
    .sort((a, b) => a - b);

  const items: Array<number | "ellipsis"> = [];
  let previous = 0;
  for (const current of sorted) {
    if (current - previous > 1) items.push("ellipsis");
    items.push(current);
    previous = current;
  }
  return items;
}

const BASE_BUTTON =
  "inline-flex h-10 min-w-10 items-center justify-center rounded-sm border px-4 text-sm font-medium transition-colors";
const IDLE_BUTTON =
  `${BASE_BUTTON} border-stone-200 bg-white text-stone-700 hover:border-emerald-300 hover:text-emerald-800`;
const DISABLED_BUTTON =
  `${BASE_BUTTON} border-stone-200 bg-white text-stone-300`;

export function Pagination({
  page,
  totalPages,
  basePath,
  query = {},
  variant = "query",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const items = getPageItems(page, totalPages);

  return (
    <nav
      aria-label="Paginasi"
      className="mt-10 flex flex-wrap items-center justify-center gap-1.5"
    >
      {page > 1 ? (
        <Link
          href={buildHref(basePath, page - 1, query, variant)}
          className={IDLE_BUTTON}
        >
          ← Sebelumnya
        </Link>
      ) : (
        <span aria-disabled="true" className={DISABLED_BUTTON}>
          ← Sebelumnya
        </span>
      )}

      {items.map((item, index) => {
        if (item === "ellipsis") {
          return (
            <span
              key={`ellipsis-${index}`}
              aria-hidden
              className="px-1.5 text-sm text-stone-400"
            >
              …
            </span>
          );
        }
        if (item === page) {
          return (
            <span
              key={item}
              aria-current="page"
              className={`${BASE_BUTTON} border-emerald-700 bg-emerald-700 text-white`}
            >
              {item}
            </span>
          );
        }
        return (
          <Link
            key={item}
            href={buildHref(basePath, item, query, variant)}
            className={IDLE_BUTTON}
          >
            {item}
          </Link>
        );
      })}

      {page < totalPages ? (
        <Link
          href={buildHref(basePath, page + 1, query, variant)}
          className={IDLE_BUTTON}
        >
          Berikutnya →
        </Link>
      ) : (
        <span aria-disabled="true" className={DISABLED_BUTTON}>
          Berikutnya →
        </span>
      )}
    </nav>
  );
}
