import "server-only";
import { wpFetch } from "./client";
import type { WpPageRaw, WpPostRaw, WpPreviewTarget } from "./types";

export interface ResolvePreviewInput {
  id?: number;
  slug?: string;
  type?: string | null;
}

/**
 * Verifikasi keberadaan konten (draft/publish) di WordPress dengan autentikasi
 * sebelum Draft Mode diaktifkan. Sengaja TIDAK di-cache.
 */
const ENDPOINTS: Record<WpPreviewTarget["type"], string> = {
  post: "wp/v2/posts",
  page: "wp/v2/pages",
  dokumentasi: "wp/v2/dokumentasi",
  agenda: "wp/v2/agenda",
  video: "wp/v2/video",
};

function normalizeType(value: string | null | undefined): WpPreviewTarget["type"] {
  if (value === "page") return "page";
  if (value === "dokumentasi") return "dokumentasi";
  if (value === "agenda") return "agenda";
  if (value === "video") return "video";
  return "post";
}

export async function resolvePreviewTarget(
  input: ResolvePreviewInput,
): Promise<WpPreviewTarget | null> {
  const type = normalizeType(input.type);
  const endpoint = ENDPOINTS[type];
  const params: Record<string, string | number> = {
    per_page: 1,
    status: "publish,draft,pending,private,future",
  };

  if (input.id) {
    params.include = input.id;
  } else if (input.slug) {
    params.slug = input.slug;
  } else {
    return null;
  }

  const { data } = await wpFetch<Array<WpPostRaw | WpPageRaw>>(endpoint, {
    params,
    preview: true,
  });

  const item = data[0];
  if (!item?.slug) return null;
  return { type, slug: item.slug };
}
