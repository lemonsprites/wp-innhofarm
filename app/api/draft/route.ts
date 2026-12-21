import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { secretMatches } from "@/lib/secrets";
import { resolvePreviewTarget } from "@/lib/wp/preview";
import type { WpPreviewTarget } from "@/lib/wp/types";

/**
 * Pintu masuk Draft Mode untuk tombol "Preview" di WordPress.
 * Contoh: /api/draft?secret=XXX&id=123&type=post
 *         /api/draft?secret=XXX&slug=judul-post&type=post
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const slugParam = searchParams.get("slug")?.trim() || undefined;
  // "post" | "page" | "dokumentasi" | "agenda" | "video" (dinormalisasi di resolvePreviewTarget).
  const type = searchParams.get("type");
  const rawId = Number.parseInt(searchParams.get("id") ?? "", 10);
  const id = Number.isFinite(rawId) && rawId > 0 ? rawId : undefined;

  if (!secretMatches(secret, process.env.DRAFT_SECRET)) {
    return new Response("Invalid token", { status: 401 });
  }

  if (!id && !slugParam) {
    return new Response("Parameter id atau slug wajib diisi.", { status: 400 });
  }

  let target: WpPreviewTarget | null;
  try {
    // Verifikasi konten ke WordPress (dengan Application Password) sebelum
    // mengaktifkan Draft Mode.
    target = await resolvePreviewTarget({ id, slug: slugParam, type });
  } catch (error) {
    console.error("[draft] Gagal verifikasi konten ke WordPress:", error);
    return new Response(
      "Gagal memverifikasi konten ke WordPress. Pastikan WORDPRESS_AUTH_USER dan WORDPRESS_AUTH_PASSWORD (Application Password) sudah diatur.",
      { status: 502 },
    );
  }

  if (!target) {
    return new Response("Invalid slug", { status: 401 });
  }

  const draft = await draftMode();
  draft.enable();

  // Redirect memakai slug hasil fetch dari WordPress (bukan input mentah)
  // untuk mencegah open redirect.
  let destination: string;
  if (target.type === "page") {
    destination =
      target.slug === "home" ? "/" : `/${encodeURIComponent(target.slug)}`;
  } else if (target.type === "dokumentasi") {
    destination = `/dokumentasi/${encodeURIComponent(target.slug)}`;
  } else if (target.type === "agenda") {
    destination = `/agenda/${encodeURIComponent(target.slug)}`;
  } else if (target.type === "video") {
    destination = `/video/${encodeURIComponent(target.slug)}`;
  } else {
    destination = `/berita/${encodeURIComponent(target.slug)}`;
  }

  redirect(destination);
}
