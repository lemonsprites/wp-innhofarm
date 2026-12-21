import { getWpBaseUrl } from "./client";
import { decodeHtmlEntities, rewriteInternalLinks, stripHtml } from "./html";
import { sanitizeWpHtml } from "./sanitize";
import type {
  WpComment,
  WpCommentRaw,
  WpDokumentasi,
  WpDokumentasiRaw,
  WpEmbedded,
  WpGalleryImage,
  WpImage,
  WpMediaRaw,
  WpPage,
  WpPageRaw,
  WpPost,
  WpPostRaw,
  WpSeo,
  WpTerm,
  WpYoastHead,
} from "./types";

/** Ubah tanggal WP (date_gmt tanpa zona) menjadi ISO 8601 UTC. */
export function wpDateToIso(dateGmt: string | undefined, fallback: string): string {
  const value = dateGmt || fallback;
  if (!value) return "";
  return /([zZ]|[+-]\d{2}:?\d{2})$/.test(value) ? value : `${value}Z`;
}

function mapImage(media: WpMediaRaw | undefined, fallbackAlt: string): WpImage | null {
  if (!media?.source_url) return null;
  return {
    url: media.source_url,
    alt: media.alt_text?.trim() || fallbackAlt,
    width: media.media_details?.width,
    height: media.media_details?.height,
  };
}

function mapTerms(
  embedded: WpEmbedded | undefined,
  taxonomy = "category",
): WpTerm[] {
  const groups = embedded?.["wp:term"] ?? [];
  const seen = new Set<number>();
  const terms: WpTerm[] = [];
  for (const term of groups.flat()) {
    if (term.taxonomy !== taxonomy || seen.has(term.id)) continue;
    seen.add(term.id);
    terms.push({
      id: term.id,
      name: decodeHtmlEntities(term.name),
      slug: term.slug,
    });
  }
  return terms;
}

function mapYoast(y: WpYoastHead | undefined): WpSeo | null {
  if (!y) return null;
  const image = y.og_image?.find((item) => item.url)?.url;
  const description = y.description ?? y.og_description;
  if (!y.title && !description && !image && !y.canonical) return null;
  return {
    title: y.title,
    description,
    canonical: y.canonical,
    image,
    noindex: y.robots?.index === "noindex",
    ogType: y.og_type,
    publishedTime: y.article_published_time,
    modifiedTime: y.article_modified_time,
  };
}

function mapContentBase(raw: WpPostRaw) {
  const title = stripHtml(raw.title?.rendered ?? "") || "Tanpa judul";
  // Tautan internal di-relatifkan lalu HTML disanitasi di sini (dalam scope
  // 'use cache' milik queries) sehingga konten yang tersimpan sudah aman.
  const contentHtml = sanitizeWpHtml(
    rewriteInternalLinks(
      raw.content?.rendered ?? raw.content?.raw ?? "",
      getWpBaseUrl(),
    ),
  );
  const excerptSource = raw.excerpt?.rendered ?? raw.excerpt?.raw ?? "";

  return {
    id: raw.id,
    slug: raw.slug,
    title,
    excerpt: stripHtml(excerptSource),
    contentHtml,
    date: wpDateToIso(raw.date_gmt, raw.date),
    modified: wpDateToIso(raw.modified_gmt, raw.modified),
    status: raw.status,
    image: mapImage(raw._embedded?.["wp:featuredmedia"]?.[0], title),
    seo: mapYoast(raw.yoast_head_json),
  };
}

export function mapWpPost(raw: WpPostRaw): WpPost {
  const base = mapContentBase(raw);
  const authorName = raw._embedded?.author?.[0]?.name;

  return {
    ...base,
    link: `/berita/${raw.slug}`,
    authorName: authorName ? decodeHtmlEntities(authorName) : null,
    categories: mapTerms(raw._embedded),
    tags: mapTerms(raw._embedded, "post_tag"),
    commentsOpen: raw.comment_status !== "closed",
  };
}

/** Normalisasi komentar WordPress (konten dijadikan teks polos). */
export function mapWpComment(raw: WpCommentRaw): WpComment {
  return {
    id: raw.id,
    postId: raw.post,
    parent: raw.parent ?? 0,
    authorName: decodeHtmlEntities(raw.author_name ?? "") || "Pengunjung",
    date: wpDateToIso(raw.date_gmt, raw.date),
    content: stripHtml(decodeHtmlEntities(raw.content?.rendered ?? "")).trim(),
  };
}

export function mapWpPage(raw: WpPageRaw): WpPage {
  const base = mapContentBase(raw);
  return {
    ...base,
    link: raw.slug === "home" ? "/" : `/${raw.slug}`,
    parent: raw.parent ?? 0,
  };
}

export function mapWpDokumentasi(raw: WpDokumentasiRaw): WpDokumentasi {
  const base = mapContentBase(raw);
  return {
    ...base,
    link: `/dokumentasi/${raw.slug}`,
    categories: mapTerms(raw._embedded, "kategori_dokumentasi"),
  };
}

/** Normalisasi attachment media (galeri). */
export function mapWpGalleryImage(raw: WpMediaRaw): WpGalleryImage {
  const sizes = raw.media_details?.sizes;
  const preferred = sizes?.large ?? sizes?.full;
  const url = preferred?.source_url ?? raw.source_url;
  const title = stripHtml(raw.title?.rendered ?? "");

  return {
    id: raw.id,
    url,
    width: preferred?.width ?? raw.media_details?.width,
    height: preferred?.height ?? raw.media_details?.height,
    alt: raw.alt_text?.trim() || title || "Dokumentasi kegiatan",
    caption: stripHtml(raw.caption?.rendered ?? ""),
    date: wpDateToIso(raw.date_gmt, raw.date ?? ""),
  };
}
