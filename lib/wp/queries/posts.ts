import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { WpRequestError, wpFetch } from "../client";
import { mapWpPost } from "../mappers";
import type {
  WpPost,
  WpPostListResult,
  WpPostRaw,
  WpSitemapEntry,
} from "../types";
import { getCategoryBySlug } from "./categories";
import { collectSitemapEntries } from "./entries";
import { getTagBySlug } from "./tags";

export const POSTS_PER_PAGE = 9;
const MAX_PER_PAGE = 48;
const PREVIEW_STATUSES = "publish,draft,pending,private,future";

async function isPreviewMode(): Promise<boolean> {
  const { isEnabled } = await draftMode();
  return isEnabled;
}

export interface GetPostsOptions {
  page?: number;
  perPage?: number;
  categorySlug?: string;
  tagSlug?: string;
  /** Filter berita berdasarkan ID penulis WordPress. */
  authorId?: number;
}

/**
 * Daftar post terpublikasi (atau draft saat Draft Mode aktif), dengan paginasi
 * dan filter kategori opsional. Hasil di-cache dengan tag "posts".
 */
export async function getPosts(
  options: GetPostsOptions = {},
): Promise<WpPostListResult> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");

  const page = Math.max(1, Math.floor(options.page ?? 1));
  const perPage = Math.min(
    MAX_PER_PAGE,
    Math.max(1, Math.floor(options.perPage ?? POSTS_PER_PAGE)),
  );
  const preview = await isPreviewMode();

  let categoryId: number | undefined;
  if (options.categorySlug) {
    const category = await getCategoryBySlug(options.categorySlug);
    if (!category) {
      return { posts: [], page, perPage, total: 0, totalPages: 0 };
    }
    categoryId = category.id;
  }

  let tagId: number | undefined;
  if (options.tagSlug) {
    const tag = await getTagBySlug(options.tagSlug);
    if (!tag) {
      return { posts: [], page, perPage, total: 0, totalPages: 0 };
    }
    tagId = tag.id;
  }

  try {
    const { data, total, totalPages } = await wpFetch<WpPostRaw[]>("wp/v2/posts", {
      params: {
        page,
        per_page: perPage,
        _embed: 1,
        categories: categoryId,
        tags: tagId,
        author: options.authorId,
        status: preview ? PREVIEW_STATUSES : undefined,
      },
      preview,
      // Basic Auth membuat WP menyertakan _embedded.author (endpoint users
      // diblokir untuk pengunjung anonim oleh mu-plugin).
      auth: true,
    });

    return {
      posts: data.map((raw) => mapWpPost(raw)),
      page,
      perPage,
      total,
      totalPages,
    };
  } catch (error) {
    // Halaman di luar jangkauan: WP membalas 400 rest_post_invalid_page_number.
    if (
      error instanceof WpRequestError &&
      error.code === "rest_post_invalid_page_number"
    ) {
      return { posts: [], page, perPage, total: 0, totalPages: 0 };
    }
    throw error;
  }
}

/** Detail satu post berdasarkan slug; null bila tidak ditemukan. */
export async function getPostBySlug(slug: string): Promise<WpPost | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts", `post-${slug}`);

  const preview = await isPreviewMode();
  const { data } = await wpFetch<WpPostRaw[]>("wp/v2/posts", {
    params: {
      slug,
      _embed: 1,
      status: preview ? PREVIEW_STATUSES : undefined,
    },
    preview,
    auth: true,
  });

  const raw = data[0];
  return raw ? mapWpPost(raw) : null;
}

/** Semua slug post (untuk sitemap & generateStaticParams). */
export async function getPostEntries(): Promise<WpSitemapEntry[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");

  return collectSitemapEntries("wp/v2/posts", 10);
}
