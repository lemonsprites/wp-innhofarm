import { revalidateTag } from "next/cache";
import { secretMatches } from "@/lib/secrets";

interface RevalidatePayload {
  action?: string;
  post_type?: string;
  slug?: string;
  old_slug?: string | null;
  taxonomy?: string;
  post_id?: number | string;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim().slice(0, 250) : "";
}

function asDigits(value: unknown): string {
  if (typeof value !== "number" && typeof value !== "string") return "";
  return String(value).replace(/[^0-9]/g, "").slice(0, 20);
}

function isAuthorized(request: Request): boolean {
  const headerSecret =
    request.headers.get("x-webhook-secret") ??
    request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  return secretMatches(headerSecret, process.env.REVALIDATE_SECRET);
}

function collectTags(payload: RevalidatePayload): string[] {
  const tags = new Set<string>();
  const action = asString(payload.action);
  const postType = asString(payload.post_type);
  const taxonomy = asString(payload.taxonomy);
  const slug = asString(payload.slug);
  const oldSlug = asString(payload.old_slug);

  if (action === "comment") {
    // Komentar baru / berubah status -> segarkan daftar komentar berita.
    const postId = asDigits(payload.post_id);
    tags.add("comments");
    if (postId) tags.add(`comments-${postId}`);
    return [...tags];
  }

  if (action === "author") {
    // Perubahan profil penulis -> segarkan halaman penulis & daftar berita.
    tags.add("authors");
    tags.add("posts");
    if (slug) tags.add(`author-${slug}`);
    return [...tags];
  }

  if (action === "term") {
    // Perubahan kategori/tagar memengaruhi daftar berita / dokumentasi.
    if (taxonomy === "kategori_dokumentasi") {
      tags.add("dokumentasi");
    } else if (taxonomy === "post_tag") {
      tags.add("posts");
      tags.add("tags");
      if (slug) tags.add(`tag-${slug}`);
    } else {
      tags.add("posts");
      tags.add("categories");
      if (slug) tags.add(`category-${slug}`);
    }
    return [...tags];
  }

  if (postType === "attachment") {
    // Upload/hapus media di Media Library -> galeri.
    tags.add("galeri");
  } else if (postType === "page") {
    tags.add("pages");
    if (slug) tags.add(`page-${slug}`);
    if (oldSlug) tags.add(`page-${oldSlug}`);
  } else if (postType === "dokumentasi") {
    tags.add("dokumentasi");
    if (slug) tags.add(`dokumentasi-${slug}`);
    if (oldSlug) tags.add(`dokumentasi-${oldSlug}`);
  } else if (postType === "agenda") {
    tags.add("agenda");
    if (slug) tags.add(`agenda-${slug}`);
    if (oldSlug) tags.add(`agenda-${oldSlug}`);
  } else if (postType === "video") {
    tags.add("video");
    if (slug) tags.add(`video-${slug}`);
    if (oldSlug) tags.add(`video-${oldSlug}`);
  } else {
    tags.add("posts");
    // Jumlah berita per kategori/tagar ikut berubah saat post disimpan/hapus.
    tags.add("categories");
    tags.add("tags");
    if (slug) tags.add(`post-${slug}`);
    if (oldSlug) tags.add(`post-${oldSlug}`);
  }

  return [...tags];
}

/**
 * Webhook on-demand revalidation dari WordPress (lihat wordpress/mu-plugins/).
 * Header wajib: x-webhook-secret (atau Authorization: Bearer <secret>).
 */
export async function POST(request: Request) {
  if (!process.env.REVALIDATE_SECRET) {
    return Response.json(
      { revalidated: false, error: "REVALIDATE_SECRET belum diatur di environment." },
      { status: 500 },
    );
  }

  if (!isAuthorized(request)) {
    return Response.json(
      { revalidated: false, error: "Unauthorized" },
      { status: 401 },
    );
  }

  let payload: RevalidatePayload;
  try {
    payload = (await request.json()) as RevalidatePayload;
  } catch {
    return Response.json(
      { revalidated: false, error: "Body harus JSON." },
      { status: 400 },
    );
  }

  const tags = collectTags(payload);
  for (const tag of tags) {
    // expire: 0 -> request berikutnya langsung menunggu data segar (tanpa stale).
    revalidateTag(tag, { expire: 0 });
  }

  return Response.json({ revalidated: true, tags, now: Date.now() });
}
