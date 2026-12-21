import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { wpFetch } from "../client";
import { decodeHtmlEntities, stripHtml } from "../html";
import type { WpTermDetail, WpTermListRaw } from "../types";

function mapTag(raw: WpTermListRaw): WpTermDetail {
  return {
    id: raw.id,
    name: decodeHtmlEntities(raw.name),
    slug: raw.slug,
    description: stripHtml(decodeHtmlEntities(raw.description ?? "")).trim(),
    count: raw.count ?? 0,
  };
}

/** Daftar tagar (hanya yang dipakai post) — di-cache & di-tag "tags". */
export async function getTags(): Promise<WpTermDetail[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("tags");

  const { data } = await wpFetch<WpTermListRaw[]>("wp/v2/tags", {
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
    terms.push(mapTag(term));
  }
  return terms;
}

/** Detail satu tagar berdasarkan slug (untuk halaman arsip tagar). */
export async function getTagBySlug(slug: string): Promise<WpTermDetail | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("tags", `tag-${slug}`);

  const { data } = await wpFetch<WpTermListRaw[]>("wp/v2/tags", {
    params: {
      slug,
      hide_empty: false,
      _fields: "id,name,slug,description,count",
    },
  });

  const raw = data[0];
  return raw ? mapTag(raw) : null;
}
