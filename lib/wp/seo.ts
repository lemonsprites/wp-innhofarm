import type { Metadata } from "next";
import { getAuthorBio } from "@/lib/authors";
import { siteConfig } from "@/lib/site";
import type {
  WpAgenda,
  WpAuthor,
  WpDokumentasi,
  WpPage,
  WpPost,
  WpVideo,
} from "./types";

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

const defaultOgImageUrl = new URL(siteConfig.ogImage.path, siteConfig.url).toString();

function defaultOpenGraphImage(alt: string = siteConfig.ogImage.alt) {
  return {
    url: defaultOgImageUrl,
    secureUrl: defaultOgImageUrl,
    width: siteConfig.ogImage.width,
    height: siteConfig.ogImage.height,
    alt,
    type: siteConfig.ogImage.type,
  };
}

function buildOpenGraphImages(
  imageUrl: string | undefined,
  alt: string,
  width?: number,
  height?: number,
) {
  const absolute = toAbsoluteUrl(imageUrl);
  if (!absolute) return [defaultOpenGraphImage(alt)];
  return [
    {
      url: absolute,
      secureUrl: absolute,
      alt,
      ...(width ? { width } : {}),
      ...(height ? { height } : {}),
    },
  ];
}

function buildTwitterImages(imageUrl: string | undefined, alt: string) {
  const absolute = toAbsoluteUrl(imageUrl);
  if (!absolute) {
    return [{ url: defaultOgImageUrl, alt: siteConfig.ogImage.alt }];
  }
  return [{ url: absolute, alt }];
}

export function buildPostMetadata(post: WpPost): Metadata {
  const title = post.seo?.title ?? post.title;
  const titleField = post.seo?.title ? { absolute: post.seo.title } : post.title;
  const description = truncate(
    post.seo?.description || post.excerpt || siteConfig.description,
  );
  const canonical = toPublicUrl(post.seo?.canonical ?? "", post.link);
  const imageUrl = post.seo?.image ?? post.image?.url;
  const imageAlt = post.image?.alt ?? post.title;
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
      authors: [post.author?.name ?? siteConfig.name],
      section,
      tags: keywords.length > 0 ? keywords : undefined,
      images: buildOpenGraphImages(
        imageUrl,
        imageAlt,
        post.image?.width,
        post.image?.height,
      ),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: buildTwitterImages(imageUrl, imageAlt),
    },
    robots: post.seo?.noindex ? { index: false, follow: false } : undefined,
  };
}

export function buildAuthorMetadata(author: WpAuthor): Metadata {
  return buildArchiveMetadata({
    title: `${author.name} — Penulis`,
    description: getAuthorBio(author),
    path: author.link,
    keywords: [author.name, "penulis", "redaksi", siteConfig.name],
  });
}

export function buildAgendaMetadata(item: WpAgenda): Metadata {
  const title = item.seo?.title ?? item.title;
  const titleField = item.seo?.title ? { absolute: item.seo.title } : item.title;
  const description = truncate(
    item.seo?.description ||
      item.excerpt ||
      `Agenda ${item.title} — ${siteConfig.name}.`,
  );
  const canonical = toPublicUrl(item.seo?.canonical ?? "", item.link);
  const imageUrl = item.seo?.image ?? item.image?.url;
  const imageAlt = item.image?.alt ?? item.title;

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
      images: buildOpenGraphImages(
        imageUrl,
        imageAlt,
        item.image?.width,
        item.image?.height,
      ),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: buildTwitterImages(imageUrl, imageAlt),
    },
    robots: item.seo?.noindex ? { index: false, follow: false } : undefined,
  };
}

export function buildVideoMetadata(item: WpVideo): Metadata {
  const title = item.seo?.title ?? item.title;
  const titleField = item.seo?.title ? { absolute: item.seo.title } : item.title;
  const description = truncate(
    item.seo?.description ||
      item.excerpt ||
      `Video ${item.title} — ${siteConfig.name}.`,
  );
  const canonical = toPublicUrl(item.seo?.canonical ?? "", item.link);
  const imageUrl = item.seo?.image ?? item.image?.url;
  const imageAlt = item.image?.alt ?? item.title;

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
      images: buildOpenGraphImages(
        imageUrl,
        imageAlt,
        item.image?.width,
        item.image?.height,
      ),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: buildTwitterImages(imageUrl, imageAlt),
    },
    robots: item.seo?.noindex ? { index: false, follow: false } : undefined,
  };
}

export function buildDokumentasiMetadata(item: WpDokumentasi): Metadata {
  const title = item.seo?.title ?? item.title;
  const titleField = item.seo?.title ? { absolute: item.seo.title } : item.title;
  const description = truncate(
    item.seo?.description || item.excerpt || siteConfig.description,
  );
  const canonical = toPublicUrl(item.seo?.canonical ?? "", item.link);
  const imageUrl = item.seo?.image ?? item.image?.url;
  const imageAlt = item.image?.alt ?? item.title;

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
      images: buildOpenGraphImages(
        imageUrl,
        imageAlt,
        item.image?.width,
        item.image?.height,
      ),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: buildTwitterImages(imageUrl, imageAlt),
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
  imageAlt?: string;
  keywords?: string[];
  noindex?: boolean;
}

/** Metadata halaman arsip & halaman statis (selalu punya OG/Twitter image). */
export function buildArchiveMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  keywords,
  noindex = false,
}: ArchiveMetadataOptions): Metadata {
  const canonical = new URL(path, siteConfig.url).toString();
  const text = truncate(description);
  const alt = imageAlt ?? title;

  return {
    title,
    description: text,
    keywords,
    alternates: { canonical },
    openGraph: {
      type: "website",
      title,
      description: text,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: buildOpenGraphImages(image, alt),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: text,
      images: buildTwitterImages(image, alt),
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
  const imageUrl = page.seo?.image ?? page.image?.url;
  const imageAlt = page.image?.alt ?? page.title;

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
      images: buildOpenGraphImages(
        imageUrl,
        imageAlt,
        page.image?.width,
        page.image?.height,
      ),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: buildTwitterImages(imageUrl, imageAlt),
    },
    robots: page.seo?.noindex ? { index: false, follow: false } : undefined,
  };
}
