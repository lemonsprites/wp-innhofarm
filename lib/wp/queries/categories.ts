import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { wpFetch } from "../client";
import { decodeHtmlEntities, stripHtml } from "../html";
import type { WpTermDetail, WpTermListRaw } from "../types";

function mapCategory(raw: WpTermListRaw): WpTermDetail {
  return {
    id: raw.id,
    name: decodeHtmlEntities(raw.name),
    slug: raw.slug,
    description: stripHtml(decodeHtmlEntities(raw.description ?? "")).trim(),
    count: raw.count ?? 0,
  };
}

/** Daftar kategori (hanya yang punya post) — di-cache & di-tag "categories". */
export async function getCategories(): Promise<WpTermDetail[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");

  const { data } = await wpFetch<WpTermListRaw[]>("wp/v2/categories", {
    params: {
      per_page: 100,
      hide_empty: true,
      _fields: "id,name,slug,description,count",
    },
  });

  const seen = new Set<number>();
  const terms: WpTermDetail[] = [];
  for (const term of data) {
    if (seen.has(term.id)) continue;
    seen.add(term.id);
    terms.push(mapCategory(term));
  }
  return terms;
}

/** Detail satu kategori berdasarkan slug (untuk halaman arsip kategori). */
export async function getCategoryBySlug(
  slug: string,
): Promise<WpTermDetail | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("categories", `category-${slug}`);

  const { data } = await wpFetch<WpTermListRaw[]>("wp/v2/categories", {
    params: {
      slug,
      hide_empty: false,
      _fields: "id,name,slug,description,count",
    },
  });

  const raw = data[0];
  return raw ? mapCategory(raw) : null;
}
