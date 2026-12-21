import { getWpBaseUrl } from "@/lib/wp/client";

const ALLOWED_EXTENSIONS =
  /\.(?:avif|gif|jpe?g|png|webp|mp4|m4v|webm|ogv|mov|mp3|ogg|wav|pdf)$/i;
const ALLOWED_CONTENT_TYPES = /^(?:image|video|audio)\//i;

function denied(status: number, message: string): Response {
  return new Response(message, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
    },
  });
}

function decodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

/**
 * Proxy media WordPress agar URL `cms.innhofarm.org/wp-content/uploads/...`
 * tidak diekspos langsung ke publik. Mendukung Range request untuk video.
 */
export async function GET(
  request: Request,
  context: { params: Promise<{ path: string[] }> },
): Promise<Response> {
  const { path } = await context.params;
  const relative = path.map(decodeSegment).join("/");

  if (
    !relative.startsWith("wp-content/uploads/") ||
    relative.includes("..") ||
    relative.includes("\\") ||
    relative.includes("\0") ||
    !ALLOWED_EXTENSIONS.test(relative)
  ) {
    return denied(404, "Media tidak ditemukan.");
  }

  let upstreamUrl: URL;
  let baseUrl: URL;
  try {
    baseUrl = new URL(getWpBaseUrl());
    upstreamUrl = new URL(relative, `${baseUrl.toString().replace(/\/+$/, "")}/`);
  } catch {
    return denied(404, "Media tidak ditemukan.");
  }

  if (
    upstreamUrl.origin !== baseUrl.origin ||
    !upstreamUrl.pathname.startsWith("/wp-content/uploads/")
  ) {
    return denied(404, "Media tidak ditemukan.");
  }

  const requestUrl = new URL(request.url);
  upstreamUrl.search = requestUrl.search;

  // Jangan izinkan pengunjung membuka URL media langsung di tab browser atau
  // hotlink dari situs lain. Request crawler/optimizer Next tidak mengirim
  // Sec-Fetch-* sehingga tetap lolos.
  const fetchMode = request.headers.get("sec-fetch-mode");
  const fetchDest = request.headers.get("sec-fetch-dest");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (
    fetchMode === "navigate" ||
    fetchDest === "document" ||
    fetchSite === "cross-site"
  ) {
    return denied(403, "Akses langsung atau hotlink media dibatasi.");
  }

  const upstreamHeaders = new Headers({
    Accept: "*/*",
    // Dipakai bila .htaccess uploads WordPress membatasi akses berdasarkan Referer.
    Referer: `${(process.env.NEXT_PUBLIC_SITE_URL || "https://innhofarm.org").replace(/\/+$/, "")}/`,
  });
  const range = request.headers.get("range");
  if (range) upstreamHeaders.set("Range", range);
  const ifNoneMatch = request.headers.get("if-none-match");
  if (ifNoneMatch) upstreamHeaders.set("If-None-Match", ifNoneMatch);
  const ifModifiedSince = request.headers.get("if-modified-since");
  if (ifModifiedSince) upstreamHeaders.set("If-Modified-Since", ifModifiedSince);

  let upstream: Response;
  try {
    upstream = await fetch(upstreamUrl, {
      headers: upstreamHeaders,
      cache: "no-store",
      redirect: "follow",
    });
  } catch {
    return denied(502, "Media sedang tidak dapat dimuat.");
  }

  if (upstream.status === 304) {
    const headers = new Headers({
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
    });
    for (const key of ["etag", "last-modified"]) {
      const value = upstream.headers.get(key);
      if (value) headers.set(key, value);
    }
    return new Response(null, { status: 304, headers });
  }

  if (!upstream.ok && upstream.status !== 206) {
    return denied(upstream.status === 404 ? 404 : 502, "Media tidak ditemukan.");
  }

  const contentType = (upstream.headers.get("content-type") ?? "")
    .split(";")[0]
    ?.trim()
    .toLowerCase();

  if (!contentType) return denied(502, "Media sedang tidak dapat dimuat.");

  const isAllowedContentType =
    ALLOWED_CONTENT_TYPES.test(contentType) ||
    contentType === "application/pdf" ||
    contentType === "application/octet-stream";
  if (!isAllowedContentType) {
    return denied(404, "Media tidak ditemukan.");
  }

  const headers = new Headers({
    "Content-Type": upstream.headers.get("content-type") ?? contentType,
    "Content-Disposition": "inline",
    "Accept-Ranges": upstream.headers.get("accept-ranges") ?? "bytes",
    "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex, nofollow, noarchive",
  });

  for (const key of [
    "content-length",
    "content-range",
    "etag",
    "last-modified",
  ]) {
    const value = upstream.headers.get(key);
    if (value) headers.set(key, value);
  }

  const status = upstream.status === 206 ? 206 : 200;
  return new Response(upstream.body, {
    status,
    statusText: upstream.statusText,
    headers,
  });
}
