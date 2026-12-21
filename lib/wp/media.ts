import "server-only";
import { getWpBaseUrl } from "./client";

/** Prefix route proxy media Next.js (lihat app/media/[...path]/route.ts). */
export const MEDIA_PROXY_PREFIX = "/media";

/**
 * Ubah URL upload WordPress menjadi URL proxy same-origin agar sumber asli
 * media tidak diekspos langsung di HTML dan akses ke CMS dapat dibatasi.
 */
export function toMediaProxyUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    const base = new URL(getWpBaseUrl());
    if (
      parsed.origin === base.origin &&
      parsed.pathname.startsWith("/wp-content/uploads/")
    ) {
      return `${MEDIA_PROXY_PREFIX}${parsed.pathname}${parsed.search}`;
    }
  } catch {
    // URL relatif (mis. sudah /media/...) atau URL eksternal: biarkan.
  }
  return url;
}

/**
 * Ganti URL `wp-content/uploads` di HTML konten WordPress menjadi path proxy
 * `/media/...` (src gambar/video, poster, srcset, dan tautan file).
 */
export function rewriteWpMediaUrls(
  html: string,
  baseUrl: string = getWpBaseUrl(),
): string {
  if (!html) return "";
  let base: URL;
  try {
    base = new URL(baseUrl);
  } catch {
    return html;
  }

  const escapedHost = base.host.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `https?://${escapedHost}(/wp-content/uploads/[^"'\\s<>]+)`,
    "gi",
  );
  return html.replace(pattern, `${MEDIA_PROXY_PREFIX}$1`);
}
