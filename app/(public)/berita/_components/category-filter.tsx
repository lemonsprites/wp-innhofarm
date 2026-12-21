import Link from "next/link";
import { getCategories } from "@/lib/wp";

const BASE_CHIP =
  "inline-flex items-center gap-1.5 rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors";
const IDLE_CHIP = `${BASE_CHIP} border-stone-200 bg-white text-stone-700 hover:border-emerald-300 hover:text-emerald-800`;
const ACTIVE_CHIP = `${BASE_CHIP} border-emerald-700 bg-emerald-700 text-white`;

interface CategoryFilterProps {
  /** Slug kategori yang sedang dibuka (untuk menandai chip aktif). */
  activeSlug?: string;
  allHref?: string;
  showAll?: boolean;
}

/**
 * Navigasi kategori berita -> halaman arsip `/berita/kategori/[slug]`.
 * Data dari cache (tag "categories") sehingga masuk static shell.
 */
export async function CategoryFilter({
  activeSlug,
  allHref = "/berita",
  showAll = true,
}: CategoryFilterProps) {
  const categories = await getCategories();
  if (categories.length === 0 && !showAll) return null;

  return (
    <nav aria-label="Kategori berita" className="flex flex-wrap gap-2">
      {showAll ? (
        <Link
          href={allHref}
          className={activeSlug ? IDLE_CHIP : ACTIVE_CHIP}
        >
          Semua Berita
        </Link>
      ) : null}
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/berita/kategori/${encodeURIComponent(category.slug)}`}
          className={activeSlug === category.slug ? ACTIVE_CHIP : IDLE_CHIP}
        >
          {category.name}
          {category.count > 0 ? (
            <span className="text-[11px] tabular-nums opacity-60">
              {category.count}
            </span>
          ) : null}
        </Link>
      ))}
    </nav>
  );
}
