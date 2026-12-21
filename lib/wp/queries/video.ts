import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { WpRequestError, wpFetch } from "../client";
import { mapWpVideo, wpDateToIso } from "../mappers";
import type { WpSitemapEntry, WpVideo, WpVideoListResult, WpVideoRaw } from "../types";

export const VIDEO_PER_PAGE = 12;
const MAX_PER_PAGE = 48;
const ENDPOINT = "wp/v2/video";
const PREVIEW_STATUSES = "publish,draft,pending,private,future";

async function isPreviewMode(): Promise<boolean> {
  const { isEnabled } = await draftMode();
  return isEnabled;
}

export interface GetVideoOptions {
  page?: number;
  perPage?: number;
}

/** Daftar video (CPT `video`), di-cache dengan tag "video". */
export async function getVideoList(
  options: GetVideoOptions = {},
): Promise<WpVideoListResult> {
  "use cache";
  cacheLife("hours");
  cacheTag("video");

  const page = Math.max(1, Math.floor(options.page ?? 1));
  const perPage = Math.min(
    MAX_PER_PAGE,
    Math.max(1, Math.floor(options.perPage ?? VIDEO_PER_PAGE)),
  );
  const preview = await isPreviewMode();

  try {
    const { data, total, totalPages } = await wpFetch<WpVideoRaw[]>(
      ENDPOINT,
      {
        params: {
          page,
          per_page: perPage,
          _embed: 1,
          status: preview ? PREVIEW_STATUSES : undefined,
        },
        preview,
        auth: true,
      },
    );

    return {
      items: data.map(mapWpVideo),
      page,
      perPage,
      total,
      totalPages,
    };
  } catch (error) {
    if (error instanceof WpRequestError) {
      if (
        error.code === "rest_post_invalid_page_number" ||
        error.code === "rest_no_route" ||
        error.status === 404
      ) {
        return { items: [], page, perPage, total: 0, totalPages: 0 };
      }
    }
    throw error;
  }
}

/**
 * Semua video (untuk feed Reels scroll tanpa batas). Di-cache dengan tag
 * "video"; maksimal 10 halaman x 100 video.
 */
export async function getAllVideos(): Promise<WpVideo[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("video");

  const preview = await isPreviewMode();
  const rawItems: WpVideoRaw[] = [];

  try {
    const first = await wpFetch<WpVideoRaw[]>(ENDPOINT, {
      params: {
        per_page: 100,
        page: 1,
        _embed: 1,
        status: preview ? PREVIEW_STATUSES : undefined,
      },
      preview,
      auth: true,
    });
    rawItems.push(...first.data);

    const totalPages = Math.min(first.totalPages, 10);
    for (let page = 2; page <= totalPages; page += 1) {
      const next = await wpFetch<WpVideoRaw[]>(ENDPOINT, {
        params: {
          per_page: 100,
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
    if (
      error instanceof WpRequestError &&
      (error.code === "rest_no_route" || error.status === 404)
    ) {
      return [];
    }
    console.warn("[wp] Gagal memuat semua video:", error);
    return [];
  }

  return rawItems.map(mapWpVideo);
}

/** Jumlah halaman daftar video (untuk generateStaticParams paginasi). */
export async function getVideoTotalPages(
  perPage = VIDEO_PER_PAGE,
): Promise<number> {
  "use cache";
  cacheLife("hours");
  cacheTag("video");

  try {
    const { total } = await wpFetch<WpVideoRaw[]>(ENDPOINT, {
      params: { per_page: 1, page: 1, _fields: "id" },
      auth: true,
    });
    return Math.max(1, Math.ceil(total / perPage));
  } catch (error) {
    if (
      error instanceof WpRequestError &&
      (error.code === "rest_no_route" || error.status === 404)
    ) {
      return 1;
    }
    console.warn("[wp] Gagal memuat jumlah halaman video:", error);
    return 1;
  }
}

/** Detail video berdasarkan slug; null bila tidak ditemukan. */
export async function getVideoBySlug(slug: string): Promise<WpVideo | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("video", `video-${slug}`);

  const preview = await isPreviewMode();
  try {
    const { data } = await wpFetch<WpVideoRaw[]>(ENDPOINT, {
      params: {
        slug,
        _embed: 1,
        status: preview ? PREVIEW_STATUSES : undefined,
      },
      preview,
      auth: true,
    });
    const raw = data[0];
    return raw ? mapWpVideo(raw) : null;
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

/** Semua slug video (sitemap & generateStaticParams). */
export async function getVideoEntries(): Promise<WpSitemapEntry[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("video");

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
    // CPT belum terdaftar di WordPress (mu-plugin belum di-update).
    if (
      error instanceof WpRequestError &&
      (error.code === "rest_no_route" || error.status === 404)
    ) {
      return [];
    }
    console.warn("[wp] Gagal memuat daftar video:", error);
  }

  return entries;
}
