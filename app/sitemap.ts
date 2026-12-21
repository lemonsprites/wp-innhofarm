import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import {
  getAgendaEntries,
  getAuthors,
  getCategories,
  getDokumentasiEntries,
  getPageEntries,
  getPostEntries,
  getTags,
  getVideoEntries,
} from "@/lib/wp";

/** Slug halaman yang ditangani route khusus Next.js (tidak didaftarkan ganda). */
const HIDDEN_PAGE_SLUGS = new Set([
  "home",
  "profil",
  "tentang-kami",
  "about",
  "struktur-kepengurusan",
  "program",
  "agenda",
  "video",
  "kontribusi",
  "crowdfunding",
  "penulis",
  "informasi-publik",
  "faq",
  "pengaduan",
  "kontak",
  "kebijakan-privasi",
  "disclaimer",
]);

function toDate(iso: string | undefined): Date | undefined {
  if (!iso) return undefined;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

/**
 * Sitemap dinamis dari WordPress. Data diambil dari fungsi ber-cache dengan
 * tag "posts"/"pages"/"dokumentasi", jadi ikut ter-invalidate oleh webhook
 * /api/revalidate.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, pages, dokumentasi, agenda, video, categories, tags, authors] =
    await Promise.all([
      getPostEntries(),
      getPageEntries(),
      getDokumentasiEntries(),
      getAgendaEntries(),
      getVideoEntries(),
      getCategories(),
      getTags(),
      getAuthors(),
    ]);

  const latestModified = toDate(posts[0]?.modified);
  const aboutModified = toDate(
    pages.find(
      (page) =>
        page.slug === "profil" ||
        page.slug === "tentang-kami" ||
        page.slug === "about",
    )?.modified,
  );

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.url}/`,
      lastModified: latestModified,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/profil`,
      lastModified: aboutModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/struktur-kepengurusan`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/program`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/agenda`,
      lastModified: toDate(agenda[0]?.modified),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/video`,
      lastModified: toDate(video[0]?.modified),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/video/galeri`,
      lastModified: toDate(video[0]?.modified),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/kontribusi`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/informasi-publik`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/informasi-publik/laporan`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/faq`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/pengaduan`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/kontak`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/berita`,
      lastModified: latestModified,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/penulis`,
      lastModified: latestModified,
      changeFrequency: "weekly",
      priority: 0.5,
    },
    ...authors.map((author) => ({
      url: `${siteConfig.url}${author.link}`,
      lastModified: latestModified,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    {
      url: `${siteConfig.url}/berita/kategori`,
      lastModified: latestModified,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...categories.map((category) => ({
      url: `${siteConfig.url}/berita/kategori/${encodeURIComponent(category.slug)}`,
      lastModified: latestModified,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...tags.map((tag) => ({
      url: `${siteConfig.url}/berita/tag/${encodeURIComponent(tag.slug)}`,
      lastModified: latestModified,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
    {
      url: `${siteConfig.url}/dokumentasi`,
      lastModified: toDate(dokumentasi[0]?.modified),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/galeri`,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/kebijakan-privasi`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteConfig.url}/disclaimer`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  for (const post of posts) {
    entries.push({
      url: `${siteConfig.url}/berita/${encodeURIComponent(post.slug)}`,
      lastModified: toDate(post.modified),
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  for (const item of dokumentasi) {
    entries.push({
      url: `${siteConfig.url}/dokumentasi/${encodeURIComponent(item.slug)}`,
      lastModified: toDate(item.modified),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const item of agenda) {
    entries.push({
      url: `${siteConfig.url}/agenda/${encodeURIComponent(item.slug)}`,
      lastModified: toDate(item.modified),
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }

  for (const item of video) {
    entries.push({
      url: `${siteConfig.url}/video/${encodeURIComponent(item.slug)}`,
      lastModified: toDate(item.modified),
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }

  for (const page of pages) {
    if (HIDDEN_PAGE_SLUGS.has(page.slug)) continue;
    entries.push({
      url: `${siteConfig.url}/${encodeURIComponent(page.slug)}`,
      lastModified: toDate(page.modified),
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }

  return entries;
}
