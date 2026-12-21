import { siteConfig } from "./site";

/**
 * Serialisasi JSON-LD dengan aman untuk disisipkan ke <script>.
 * Mengganti "<" agar potongan string berbahaya tidak bisa menutup tag script.
 */
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

/** URL absolut situs Next.js dari path relatif. */
export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

export interface BreadcrumbJsonLdItem {
  name: string;
  path: string;
}

/** JSON-LD BreadcrumbList (schema.org). */
export function breadcrumbJsonLd(items: BreadcrumbJsonLdItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export interface CollectionJsonLdOptions {
  name: string;
  description: string;
  path: string;
  items: Array<{ name: string; path: string }>;
  crumbs: BreadcrumbJsonLdItem[];
}

export interface WebPageJsonLdOptions {
  /** schema.org type: "WebPage", "FAQPage", "ContactPage", "AboutPage", dst. */
  type?: string;
  name: string;
  description: string;
  path: string;
  crumbs: BreadcrumbJsonLdItem[];
  /** Properti tambahan (mis. mainEntity untuk FAQPage). */
  extra?: Record<string, unknown>;
}

export function webPageJsonLd({
  type = "WebPage",
  name,
  description,
  path,
  crumbs,
  extra = {},
}: WebPageJsonLdOptions) {
  return [
    {
      "@context": "https://schema.org",
      "@type": type,
      name,
      description,
      url: absoluteUrl(path),
      inLanguage: "id-ID",
      isPartOf: {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      ...extra,
    },
    breadcrumbJsonLd(crumbs),
  ];
}

/** JSON-LD CollectionPage + ItemList + BreadcrumbList untuk halaman arsip. */
export function collectionPageJsonLd({
  name,
  description,
  path,
  items,
  crumbs,
}: CollectionJsonLdOptions) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name,
      description,
      url: absoluteUrl(path),
      inLanguage: "id-ID",
      isPartOf: {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          url: absoluteUrl(item.path),
        })),
      },
    },
    breadcrumbJsonLd(crumbs),
  ];
}
