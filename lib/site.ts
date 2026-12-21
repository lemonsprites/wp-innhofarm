function normalizeSiteUrl(value: string | undefined): string {
  const fallback = "http://localhost:3000";
  if (!value) return fallback;
  try {
    return new URL(value).toString().replace(/\/+$/, "");
  } catch {
    return fallback;
  }
}

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Yayasan Mitra Innhofarm Nusantara",
  shortName: process.env.NEXT_PUBLIC_SITE_SHORT_NAME || "Innhofarm",
  tagline: "Lestari, Mandiri, Berkelanjutan",
  description:
    "Yayasan Mitra Innhofarm Nusantara hadir mendorong inovasi pertanian, pemberdayaan masyarakat, dan kolaborasi berkelanjutan untuk ketahanan pangan Nusantara.",
  url: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  locale: "id_ID",
  nav: [
    { href: "/", label: "Beranda" },
    { href: "/profil", label: "Profil" },
    { href: "/struktur-kepengurusan", label: "Struktur" },
    { href: "/berita", label: "Berita" },
    { href: "/dokumentasi", label: "Dokumentasi" },
    { href: "/galeri", label: "Galeri" },
    { href: "/kontak", label: "Kontak" },
  ],
} as const;
