import { wpFetch } from "../client";
import { wpDateToIso } from "../mappers";
import type { WpEntryRaw, WpSitemapEntry } from "../types";

/**
 * Ambil semua slug + tanggal modified dari sebuah collection WP (dipakai untuk
 * sitemap dan generateStaticParams). Maksimal `maxPages` x 100 entri.
 *
 * Tidak memakai `'use cache'` sendiri — pemanggil yang membungkusnya dengan
 * `'use cache'`, `cacheLife`, dan `cacheTag`.
 */
export async function collectSitemapEntries(
  endpoint: string,
  maxPages: number,
): Promise<WpSitemapEntry[]> {
  const perPage = 100;
  const entries: WpSitemapEntry[] = [];

  const toEntry = (raw: WpEntryRaw): WpSitemapEntry => ({
    slug: raw.slug,
    modified: wpDateToIso(raw.modified_gmt, raw.modified ?? ""),
  });

  const fields = "slug,modified,modified_gmt";

  try {
    const first = await wpFetch<WpEntryRaw[]>(endpoint, {
      params: {
        per_page: perPage,
        page: 1,
        orderby: "modified",
        order: "desc",
        _fields: fields,
      },
      auth: true,
    });
    entries.push(...first.data.map(toEntry));

    const pageCount = Math.min(first.totalPages, maxPages);
    for (let page = 2; page <= pageCount; page += 1) {
      const next = await wpFetch<WpEntryRaw[]>(endpoint, {
        params: {
          per_page: perPage,
          page,
          orderby: "modified",
          order: "desc",
          _fields: fields,
        },
        auth: true,
      });
      entries.push(...next.data.map(toEntry));
    }
  } catch (error) {
    // Jangan gagalkan build/prerender bila WordPress sedang tidak bisa diakses.
    console.warn(`[wp] Gagal memuat daftar entri ${endpoint}:`, error);
  }

  return entries;
}
