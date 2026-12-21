import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { WpRequestError, wpFetch } from "../client";
import { mapWpAgenda, wpDateToIso } from "../mappers";
import type { WpAgenda, WpAgendaRaw, WpSitemapEntry } from "../types";

const ENDPOINT = "wp/v2/agenda";
const MAX_PER_PAGE = 100;
const MAX_FETCH_PAGES = 10;
const PREVIEW_STATUSES = "publish,draft,pending,private,future";

async function isPreviewMode(): Promise<boolean> {
  const { isEnabled } = await draftMode();
  return isEnabled;
}

const STATUS_ORDER: Record<WpAgenda["status"], number> = {
  ongoing: 0,
  upcoming: 1,
  past: 2,
};

/** Urutkan: sedang berlangsung → mendatang (terdekat) → selesai (terbaru). */
function sortAgenda(items: WpAgenda[]): WpAgenda[] {
  return [...items].sort((a, b) => {
    const statusOrder = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
    if (statusOrder !== 0) return statusOrder;
    if (a.status === "past") {
      return b.startDate.localeCompare(a.startDate);
    }
    return a.startDate.localeCompare(b.startDate);
  });
}

/**
 * Semua agenda dari CPT WordPress `agenda` (dikelola dari WP Admin).
 * Di-cache dengan tag "agenda"; webhook save/delete agenda akan
 * meng-invalidate cache ini.
 */
export async function getAllAgenda(): Promise<WpAgenda[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("agenda");

  const preview = await isPreviewMode();
  const rawItems: WpAgendaRaw[] = [];

  try {
    const first = await wpFetch<WpAgendaRaw[]>(ENDPOINT, {
      params: {
        per_page: MAX_PER_PAGE,
        page: 1,
        _embed: 1,
        status: preview ? PREVIEW_STATUSES : undefined,
      },
      preview,
      auth: true,
    });
    rawItems.push(...first.data);

    const totalPages = Math.min(first.totalPages, MAX_FETCH_PAGES);
    for (let page = 2; page <= totalPages; page += 1) {
      const next = await wpFetch<WpAgendaRaw[]>(ENDPOINT, {
        params: {
          per_page: MAX_PER_PAGE,
          page,
          _embed: 1,
          status: preview ? PREVIEW_STATUSES : undefined,
        },
        preview,
        auth: true,
      });
      rawItems.push(...next.data);
    }
  } catch (error) {
    // CPT belum terdaftar di WordPress (mu-plugin belum di-update) atau WP
    // sedang bermasalah: halaman agenda tetap tampil dengan daftar kosong.
    if (
      error instanceof WpRequestError &&
      (error.code === "rest_no_route" || error.status === 404)
    ) {
      return [];
    }
    console.warn("[wp] Gagal memuat agenda:", error);
    return [];
  }

  return sortAgenda(rawItems.map((raw) => mapWpAgenda(raw)));
}

export interface GetAgendaOptions {
  /** "upcoming" = sedang berlangsung + mendatang; "past" = selesai. */
  status?: "upcoming" | "past" | "all";
  limit?: number;
}

/** Daftar agenda terurut (mendatang lebih dulu), dengan filter status & limit. */
export async function getAgendaList(
  options: GetAgendaOptions = {},
): Promise<WpAgenda[]> {
  const items = await getAllAgenda();
  const filtered =
    options.status === "upcoming"
      ? items.filter((item) => item.status !== "past")
      : options.status === "past"
        ? items.filter((item) => item.status === "past")
        : items;

  if (typeof options.limit === "number") {
    return filtered.slice(0, Math.max(0, Math.floor(options.limit)));
  }
  return filtered;
}

/** Detail agenda berdasarkan slug; null bila tidak ditemukan. */
export async function getAgendaBySlug(slug: string): Promise<WpAgenda | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("agenda", `agenda-${slug}`);

  const preview = await isPreviewMode();
  try {
    const { data } = await wpFetch<WpAgendaRaw[]>(ENDPOINT, {
      params: {
        slug,
        _embed: 1,
        status: preview ? PREVIEW_STATUSES : undefined,
      },
      preview,
      auth: true,
    });
    const raw = data[0];
    return raw ? mapWpAgenda(raw) : null;
  } catch (error) {
    if (
      error instanceof WpRequestError &&
      (error.code === "rest_no_route" || error.status === 404)
    ) {
      return null;
    }
    throw error;
  }
}

/** Semua slug agenda (sitemap & generateStaticParams). */
export async function getAgendaEntries(): Promise<WpSitemapEntry[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("agenda");

  const perPage = 100;
  const maxPages = 5;
  const entries: WpSitemapEntry[] = [];
  const toEntry = (raw: {
    slug: string;
    modified?: string;
    modified_gmt?: string;
  }): WpSitemapEntry => ({
    slug: raw.slug,
    modified: wpDateToIso(raw.modified_gmt, raw.modified ?? ""),
  });

  try {
    const first = await wpFetch<
      Array<{ slug: string; modified?: string; modified_gmt?: string }>
    >(ENDPOINT, {
      params: {
        per_page: perPage,
        page: 1,
        orderby: "modified",
        order: "desc",
        _fields: "slug,modified,modified_gmt",
      },
      auth: true,
    });
    entries.push(...first.data.map(toEntry));

    const pageCount = Math.min(first.totalPages, maxPages);
    for (let page = 2; page <= pageCount; page += 1) {
      const next = await wpFetch<
        Array<{ slug: string; modified?: string; modified_gmt?: string }>
      >(ENDPOINT, {
        params: {
          per_page: perPage,
          page,
          orderby: "modified",
          order: "desc",
          _fields: "slug,modified,modified_gmt",
        },
        auth: true,
      });
      entries.push(...next.data.map(toEntry));
    }
  } catch (error) {
    // CPT belum terdaftar di WordPress -> sitemap tetap valid tanpa agenda.
    if (
      error instanceof WpRequestError &&
      (error.code === "rest_no_route" || error.status === 404)
    ) {
      return [];
    }
    console.warn("[wp] Gagal memuat daftar agenda:", error);
  }

  return entries;
}