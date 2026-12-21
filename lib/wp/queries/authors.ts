import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { wpFetch } from "../client";
import { mapWpAuthor } from "../mappers";
import type { WpAuthor, WpAuthorRaw } from "../types";

/**
 * Role WordPress yang boleh tampil sebagai penulis publik. Subscriber dan
 * kontributor yang belum punya berita terbit tidak perlu halaman profil.
 */
const PUBLIC_AUTHOR_ROLES = new Set(["administrator", "editor", "author"]);

const AUTHOR_FIELDS =
  "id,name,slug,description,url,link,avatar_urls,roles";

function isPublicAuthor(raw: WpAuthorRaw): boolean {
  if (!raw.roles || raw.roles.length === 0) return true;
  return raw.roles.some((role) => PUBLIC_AUTHOR_ROLES.has(role));
}

function mapAuthorList(data: WpAuthorRaw[]): WpAuthor[] {
  const seen = new Set<number>();
  const authors: WpAuthor[] = [];
  for (const raw of data) {
    if (!isPublicAuthor(raw)) continue;
    const author = mapWpAuthor(raw);
    if (!author || seen.has(author.id)) continue;
    seen.add(author.id);
    authors.push(author);
  }
  return authors;
}

/** Semua penulis publik WordPress (role admin/editor/author). */
export async function getAuthors(): Promise<WpAuthor[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("authors", "posts");

  try {
    const { data } = await wpFetch<WpAuthorRaw[]>("wp/v2/users", {
      params: {
        per_page: 100,
        context: "edit",
        _fields: AUTHOR_FIELDS,
      },
      auth: true,
    });
    return mapAuthorList(data);
  } catch (error) {
    console.warn("[wp] Gagal memuat daftar penulis:", error);
    return [];
  }
}

/** Profil satu penulis berdasarkan slug user WordPress. */
export async function getAuthorBySlug(slug: string): Promise<WpAuthor | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("authors", `author-${slug}`);

  try {
    const { data } = await wpFetch<WpAuthorRaw[]>("wp/v2/users", {
      params: {
        slug,
        per_page: 1,
        context: "edit",
        _fields: AUTHOR_FIELDS,
      },
      auth: true,
    });
    return mapAuthorList(data)[0] ?? null;
  } catch (error) {
    console.warn(`[wp] Gagal memuat penulis "${slug}":`, error);
    return null;
  }
}
