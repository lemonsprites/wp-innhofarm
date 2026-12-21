import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/skeletons";
import { getPageBySlug, getPageEntries } from "@/lib/wp";
import { buildPageMetadata } from "@/lib/wp/seo";
import { CmsPage } from "./_components/cms-page";

/**
 * Tunggu hasil render lengkap untuk slug yang belum diprerender, sehingga
 * slug tidak dikenal langsung mendapat HTTP 404 yang benar.
 */
export const ensureStatic = "navigation";

/** Placeholder agar generateStaticParams tidak kosong (validasi Cache Components). */
const PLACEHOLDER_SLUG = "__placeholder__";

/**
 * Slug yang punya route khusus di Next.js dan tidak boleh ditangani [slug]:
 * - "home" -> "/" (app/(public)/page.tsx)
 * - "profil" -> app/(public)/profil/page.tsx
 * - "struktur-kepengurusan" -> app/(public)/struktur-kepengurusan/page.tsx
 * - "kebijakan-privasi" & "disclaimer" -> halaman legal statis Next.js
 */
const RESERVED_SLUGS = new Set([
  "home",
  "profil",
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

/**
 * Prerender halaman statis WordPress saat build. Placeholder akan berakhir di
 * notFound() saat dirender.
 */
export async function generateStaticParams() {
  const entries = (await getPageEntries()).filter(
    (entry) => !RESERVED_SLUGS.has(entry.slug),
  );
  if (entries.length === 0) {
    return [{ slug: PLACEHOLDER_SLUG }];
  }
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata(
  props: PageProps<"/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const page = await getPageBySlug(slug);
  if (!page) return { title: "Halaman tidak ditemukan" };
  return buildPageMetadata(page);
}

export default function CmsRoutePage(props: PageProps<"/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <CmsPage params={props.params} />
    </Suspense>
  );
}
