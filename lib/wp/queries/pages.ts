import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { wpFetch } from "../client";
import { mapWpPage } from "../mappers";
import type { WpPage, WpPageRaw, WpSitemapEntry } from "../types";
import { collectSitemapEntries } from "./entries";

const PREVIEW_STATUSES = "publish,draft,pending,private,future";

async function isPreviewMode(): Promise<boolean> {
  const { isEnabled } = await draftMode();
  return isEnabled;
}

/** Detail satu halaman statis berdasarkan slug; null bila tidak ditemukan. */
export async function getPageBySlug(slug: string): Promise<WpPage | null> {
  "use cache";
  cacheLife("days");
  cacheTag("pages", `page-${slug}`);

  const preview = await isPreviewMode();
  const { data } = await wpFetch<WpPageRaw[]>("wp/v2/pages", {
    params: {
      slug,
      _embed: 1,
      status: preview ? PREVIEW_STATUSES : undefined,
    },
    preview,
    auth: true,
  });

  const raw = data[0];
  return raw ? mapWpPage(raw) : null;
}

/** Semua slug halaman (untuk sitemap & generateStaticParams). */
export async function getPageEntries(): Promise<WpSitemapEntry[]> {
  "use cache";
  cacheLife("days");
  cacheTag("pages");

  return collectSitemapEntries("wp/v2/pages", 5);
}

/**
 * Halaman profil lembaga: utamakan page slug "profil", lalu fallback ke
 * "tentang-kami" / "about" (slug lama). Null bila belum dibuat di WordPress.
 */
export async function getAboutPage(): Promise<WpPage | null> {
  "use cache";
  cacheLife("days");
  cacheTag("pages", "page-profil", "page-tentang-kami", "page-about");

  const primary = await getPageBySlug("profil");
  if (primary) return primary;
  const legacy = await getPageBySlug("tentang-kami");
  if (legacy) return legacy;
  return getPageBySlug("about");
}
