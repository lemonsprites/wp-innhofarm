import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import type { WpDokumentasi, WpPage, WpPost } from "./types";

/** Resolve URL/path apa pun ke origin situs Next.js (bukan domain WordPress). */
function toPublicUrl(pathOrUrl: string, fallbackPath: string): string {
  let pathname = fallbackPath;
  if (pathOrUrl) {
    try {
      const parsed = new URL(pathOrUrl, siteConfig.url);
      pathname = `${parsed.pathname}${parsed.search}`;
    } catch {
      // pakai fallbackPath
    }
  }
  return new URL(pathname, siteConfig.url).toString();
}

function toAbsoluteUrl(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url, siteConfig.url).toString();
  } catch {
    return undefined;
  }
}

function truncate(text: string, max = 160): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

export function buildPostMetadata(post: WpPost): Metadata {
  const title = post.seo?.title ?? post.title;
  const titleField = post.seo?.title ? { absolute: post.seo.title } : post.title;
  const description = truncate(
    post.seo?.description || post.excerpt || siteConfig.description,
  );
  const canonical = toPublicUrl(post.seo?.canonical ?? "", post.link);
  const image = toAbsoluteUrl(post.seo?.image ?? post.image?.url);
  const keywords = post.tags.map((tag) => tag.name);
  const section = post.categories[0]?.name;

  return {
    title: titleField,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      publishedTime: post.seo?.publishedTime ?? post.date,
      modifiedTime: post.seo?.modifiedTime ?? post.modified,
      authors: [post.authorName ?? siteConfig.name],
      section,
      tags: keywords.length > 0 ? keywords : undefined,
      images: image ? [{ url: image, alt: post.image?.alt ?? post.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
    robots: post.seo?.noindex ? { index: false, follow: false } : undefined,
  };
}

export function buildDokumentasiMetadata(item: WpDokumentasi): Metadata {
  const title = item.seo?.title ?? item.title;
  const titleField = item.seo?.title ? { absolute: item.seo.title } : item.title;
  const description = truncate(
    item.seo?.description || item.excerpt || siteConfig.description,
  );
  const canonical = toPublicUrl(item.seo?.canonical ?? "", item.link);
  const image = toAbsoluteUrl(item.seo?.image ?? item.image?.url);

  return {
    title: titleField,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      publishedTime: item.seo?.publishedTime ?? item.date,
      modifiedTime: item.seo?.modifiedTime ?? item.modified,
      images: image ? [{ url: image, alt: item.image?.alt ?? item.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
    robots: item.seo?.noindex ? { index: false, follow: false } : undefined,
  };
}

export interface ArchiveMetadataOptions {
  title: string;
  description: string;
  /** Path relatif situs Next.js, mis. "/berita/kategori/kegiatan". */
  path: string;
  image?: string;
  noindex?: boolean;
}

/** Metadata halaman arsip (portal berita, kategori, tagar, browse kategori). */
export function buildArchiveMetadata({
  title,
  description,
  path,
  image,
  noindex = false,
}: ArchiveMetadataOptions): Metadata {
  const canonical = new URL(path, siteConfig.url).toString();
  const text = truncate(description);
  const absoluteImage = toAbsoluteUrl(image);

  return {
    title,
    description: text,
    alternates: { canonical },
    openGraph: {
      type: "website",
      title,
      description: text,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: absoluteImage ? [{ url: absoluteImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: text,
      images: absoluteImage ? [absoluteImage] : undefined,
    },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

export function buildPageMetadata(page: WpPage): Metadata {
  const title = page.seo?.title ?? page.title;
  const titleField = page.seo?.title ? { absolute: page.seo.title } : page.title;
  const description = truncate(
    page.seo?.description || page.excerpt || siteConfig.description,
  );
  const canonical = toPublicUrl(page.seo?.canonical ?? "", page.link);
  const image = toAbsoluteUrl(page.seo?.image ?? page.image?.url);

  return {
    title: titleField,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: image ? [{ url: image, alt: page.image?.alt ?? page.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
    robots: page.seo?.noindex ? { index: false, follow: false } : undefined,
  };
}
