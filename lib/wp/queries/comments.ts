import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { wpFetch } from "../client";
import { mapWpComment } from "../mappers";
import type { WpComment, WpCommentRaw } from "../types";

/**
 * Komentar yang sudah disetujui untuk satu berita.
 * Cache singkat (revalidate 1 menit) + tag `comments-{postId}` agar bisa
 * di-invalidate manual dari route POST /api/comments atau webhook.
 */
export async function getPostComments(postId: number): Promise<WpComment[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("comments", `comments-${postId}`);

  try {
    const { data } = await wpFetch<WpCommentRaw[]>("wp/v2/comments", {
      params: {
        post: postId,
        status: "approve",
        per_page: 50,
        orderby: "date_gmt",
        order: "asc",
        _fields: "id,post,parent,author_name,date,date_gmt,content",
      },
    });
    return data
      .map(mapWpComment)
      .filter((comment) => comment.content.length > 0);
  } catch (error) {
    console.warn("[wp] Gagal memuat komentar:", error);
    return [];
  }
}
