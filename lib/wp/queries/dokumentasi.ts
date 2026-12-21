import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { WpRequestError, wpFetch, type WpQueryValue } from "../client";
import { mapWpDokumentasi } from "../mappers";
import type {
  WpDokumentasi,
  WpDokumentasiListResult,
  WpDokumentasiRaw,
  WpSitemapEntry,
} from "../types";
import { collectSitemapEntries } from "./entries";

export const DOKUMENTASI_PER_PAGE = 9;
const MAX_PER_PAGE = 48;
const ENDPOINT = "wp/v2/dokumentasi";
const PREVIEW_STATUSES = "publish,draft,pending,private,future";

async function isPreviewMode(): Promise<boolean> {
  const { isEnabled } = await draftMode();
  return isEnabled;
}

export interface GetDokumentasiOptions {
  page?: number;
  perPage?: number;
}

/**
 * Permintaan dokumentasi dengan fallback tanpa `_embed=1`: jika WordPress
 * sedang berat memuat relasi media/taksonomi, versi ringan tetap bisa tampil
 * (tanpa gambar/kategori) daripada halaman gagal total.
 */
async function requestDokumentasi(
  params: Record<string, WpQueryValue>,
  preview: boolean,
) {
  try {
    return await wpFetch<WpDokumentasiRaw[]>(ENDPOINT, {
      params: { ...params, _embed: 1 },
      preview,
      auth: true,
    });
  } catch (error) {
    if (
      error instanceof WpRequestError &&
      (error.code === "rest_no_route" ||
        error.status === 404 ||
        error.code === "rest_post_invalid_page_number")
    ) {
      throw error;
    }
    console.warn(
      "[wp] Dokumentasi: permintaan dengan _embed gagal, mencoba tanpa embed:",
      error,
    );
    return wpFetch<WpDokumentasiRaw[]>(ENDPOINT, {
      params: { ...params, _embed: undefined },
      preview,
      auth: true,
    });
  }
}

async function getCachedDokumentasiList(
  page: number,
  perPage: number,
): Promise<WpDokumentasiListResult> {
  "use cache";
  cacheLife("hours");
  cacheTag("dokumentasi");

  const preview = await isPreviewMode();
  const { data, total, totalPages } = await requestDokumentasi(
    {
      page,
      per_page: perPage,
      status: preview ? PREVIEW_STATUSES : undefined,
    },
    preview,
  );

  return {
    items: data.map(mapWpDokumentasi),
    page,
    perPage,
    total,
    totalPages,
  };
}

/** Daftar dokumentasi (CPT `dokumentasi`), ter-cache dengan tag "dokumentasi". */
export async function getDokumentasiList(
  options: GetDokumentasiOptions = {},
): Promise<WpDokumentasiListResult> {
  const page = Math.max(1, Math.floor(options.page ?? 1));
  const perPage = Math.min(
    MAX_PER_PAGE,
    Math.max(1, Math.floor(options.perPage ?? DOKUMENTASI_PER_PAGE)),
  );

  try {
    return await getCachedDokumentasiList(page, perPage);
  } catch (error) {
    if (error instanceof WpRequestError) {
      // Halaman di luar jangkauan, atau CPT belum terdaftar di WordPress
      // (mu-plugin belum terpasang) -> tampilkan daftar kosong.
      if (
        error.code === "rest_post_invalid_page_number" ||
        error.code === "rest_no_route" ||
        error.status === 404
      ) {
        return { items: [], page, perPage, total: 0, totalPages: 0 };
      }
    }
    // Gangguan jaringan/5xx setelah semua retry: tetap render halaman dengan
    // pesan ramah (bukan error boundary) agar pengunjung tidak melihat layar
    // gagal total. Hasil gagal tidak di-cache agar pulih otomatis saat WP kembali.
    console.warn("[wp] Gagal memuat dokumentasi:", error);
    return {
      items: [],
      page,
      perPage,
      total: 0,
      totalPages: 0,
      unavailable: true,
    };
  }
}

/** Jumlah halaman daftar dokumentasi (untuk generateStaticParams paginasi). */
export async function getDokumentasiTotalPages(
  perPage = DOKUMENTASI_PER_PAGE,
): Promise<number> {
  "use cache";
  cacheLife("hours");
  cacheTag("dokumentasi");

  try {
    const { total } = await wpFetch<WpDokumentasiRaw[]>(ENDPOINT, {
      params: { per_page: 1, page: 1, _fields: "id" },
      auth: true,
    });
    return Math.max(1, Math.ceil(total / perPage));
  } catch (error) {
    console.warn("[wp] Gagal memuat jumlah halaman dokumentasi:", error);
    return 1;
  }
}

export async function getDokumentasiBySlug(
  slug: string,
): Promise<WpDokumentasi | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("dokumentasi", `dokumentasi-${slug}`);

  const preview = await isPreviewMode();
  try {
    const { data } = await requestDokumentasi(
      {
        slug,
        status: preview ? PREVIEW_STATUSES : undefined,
      },
      preview,
    );

    const raw = data[0];
    return raw ? mapWpDokumentasi(raw) : null;
  } catch (error) {
    if (
      error instanceof WpRequestError &&
      (error.code === "rest_no_route" || error.status === 404)
    ) {
      return null;
    }
    // Fallback: cari dari daftar dokumentasi yang mungkin sudah ter-cache.
    console.warn(
      `[wp] Gagal memuat dokumentasi "${slug}", mencoba daftar cache:`,
      error,
    );
    try {
      const list = await getDokumentasiList({ perPage: MAX_PER_PAGE });
      const fallback = list.items.find((item) => item.slug === slug);
      if (fallback) return fallback;
    } catch (fallbackError) {
      console.warn("[wp] Fallback daftar dokumentasi gagal:", fallbackError);
    }
    throw error;
  }
}

/** Semua slug dokumentasi (sitemap & generateStaticParams). */
export async function getDokumentasiEntries(): Promise<WpSitemapEntry[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("dokumentasi");

  return collectSitemapEntries(ENDPOINT, 5);
}
