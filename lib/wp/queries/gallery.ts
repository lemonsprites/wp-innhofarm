import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { WpRequestError, wpFetch } from "../client";
import { mapWpGalleryImage } from "../mappers";
import type { WpGalleryResult, WpMediaRaw } from "../types";

export const GALLERY_PER_PAGE = 12;
const MAX_PER_PAGE = 48;
const ENDPOINT = "wp/v2/media";

export interface GetGalleryOptions {
  page?: number;
  perPage?: number;
}

/**
 * Foto galeri diambil dari Media Library WordPress.
 * `parent=0` = hanya attachment yang diupload langsung di Media Library
 * (tidak menempel ke post/page/dokumentasi), sehingga featured image konten
 * tidak ikut masuk galeri.
 */
export async function getGalleryImages(
  options: GetGalleryOptions = {},
): Promise<WpGalleryResult> {
  "use cache";
  cacheLife("hours");
  cacheTag("galeri");

  const page = Math.max(1, Math.floor(options.page ?? 1));
  const perPage = Math.min(
    MAX_PER_PAGE,
    Math.max(1, Math.floor(options.perPage ?? GALLERY_PER_PAGE)),
  );

  try {
    const { data, total, totalPages } = await wpFetch<WpMediaRaw[]>(ENDPOINT, {
      params: {
        page,
        per_page: perPage,
        media_type: "image",
        parent: 0,
        orderby: "date",
        order: "desc",
      },
      auth: true,
    });

    return {
      images: data.map(mapWpGalleryImage),
      page,
      perPage,
      total,
      totalPages,
    };
  } catch (error) {
    if (
      error instanceof WpRequestError &&
      error.code === "rest_post_invalid_page_number"
    ) {
      return { images: [], page, perPage, total: 0, totalPages: 0 };
    }
    throw error;
  }
}

/** Jumlah halaman galeri (untuk generateStaticParams paginasi). */
export async function getGalleryTotalPages(
  perPage = GALLERY_PER_PAGE,
): Promise<number> {
  "use cache";
  cacheLife("hours");
  cacheTag("galeri");

  try {
    const { total } = await wpFetch<WpMediaRaw[]>(ENDPOINT, {
      params: {
        per_page: 1,
        page: 1,
        media_type: "image",
        parent: 0,
        _fields: "id",
      },
      auth: true,
    });
    return Math.max(1, Math.ceil(total / perPage));
  } catch (error) {
    console.warn("[wp] Gagal memuat jumlah halaman galeri:", error);
    return 1;
  }
}
