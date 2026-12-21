import "server-only";

const DEFAULT_WP_URL = "https://cms.innhofarm.org";

export class WpRequestError extends Error {
  readonly status: number;
  readonly url: string;
  readonly code: string | null;

  constructor(message: string, status: number, url: string, code: string | null = null) {
    super(message);
    this.name = "WpRequestError";
    this.status = status;
    this.url = url;
    this.code = code;
  }
}

/** Base URL WordPress tanpa trailing slash. */
export function getWpBaseUrl(): string {
  return (process.env.WORDPRESS_API_URL || DEFAULT_WP_URL).replace(/\/+$/, "");
}

function getAuthHeader(): string | null {
  const user = process.env.WORDPRESS_AUTH_USER;
  const password = process.env.WORDPRESS_AUTH_PASSWORD;
  if (!user || !password) return null;
  return `Basic ${Buffer.from(`${user}:${password}`).toString("base64")}`;
}

export type WpQueryValue = string | number | boolean | undefined | null;

export interface WpFetchOptions {
  /** Query string yang ditambahkan ke endpoint. Nilai kosong dilewati. */
  params?: Record<string, WpQueryValue>;
  /** Konten draft/privat: tambahkan context=edit + Basic Auth Application Password. */
  preview?: boolean;
  signal?: AbortSignal;
}

export interface WpFetchResult<T> {
  data: T;
  total: number;
  totalPages: number;
  headers: Headers;
}

/**
 * Fetch ke WP REST API: `<WORDPRESS_API_URL>/wp-json/<path>`.
 *
 * Catatan Cache Components: `fetch` di sini TIDAK di-cache sendiri.
 * Bungkus pemanggilan dengan fungsi `'use cache'` (lihat lib/wp/queries/*).
 */
export async function wpFetch<T>(
  path: string,
  options: WpFetchOptions = {},
): Promise<WpFetchResult<T>> {
  const { params = {}, preview = false, signal } = options;

  const url = new URL(`${getWpBaseUrl()}/wp-json/${path.replace(/^\/+/, "")}`);
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;
    url.searchParams.set(key, String(value));
  }
  if (preview) url.searchParams.set("context", "edit");

  const headers: Record<string, string> = { Accept: "application/json" };
  if (preview) {
    const auth = getAuthHeader();
    if (!auth) {
      throw new WpRequestError(
        "Mode pratinjau membutuhkan WORDPRESS_AUTH_USER dan WORDPRESS_AUTH_PASSWORD (Application Password).",
        500,
        url.toString(),
      );
    }
    headers.Authorization = auth;
  }

  const response = await fetch(url, { headers, signal });

  if (!response.ok) {
    let code: string | null = null;
    let detail = "";
    try {
      const body = (await response.json()) as { code?: string; message?: string };
      code = body.code ?? null;
      detail = body.message ?? body.code ?? "";
    } catch {
      // body bukan JSON, abaikan
    }
    throw new WpRequestError(
      `WordPress REST API ${response.status} untuk ${url.pathname}${detail ? `: ${detail}` : ""}`,
      response.status,
      url.toString(),
      code,
    );
  }

  const data = (await response.json()) as T;
  return {
    data,
    total: Number(response.headers.get("x-wp-total") ?? 0),
    totalPages: Number(response.headers.get("x-wp-totalpages") ?? 0),
    headers: response.headers,
  };
}
