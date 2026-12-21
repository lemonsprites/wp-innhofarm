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
  seoTitle:
    "Yayasan Mitra Innhofarm Nusantara — Pertanian & Ketahanan Pangan Ciamis",
  description:
    "Yayasan Mitra Innhofarm Nusantara di Ciamis, Jawa Barat, mendorong inovasi pertanian, pemberdayaan masyarakat, dan ketahanan pangan melalui pendampingan, edukasi, dan kolaborasi lintas sektor.",
  ogImage: {
    path: "/og-innhofarm.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Yayasan Mitra Innhofarm Nusantara — Pertanian lestari, masyarakat mandiri, pangan terjamin",
  },
  url: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  locale: "id_ID",
  nav: [
    { href: "/", label: "Beranda" },
    { href: "/profil", label: "Profil" },
    { href: "/program", label: "Program" },
    { href: "/kontribusi", label: "Kontribusi", badge: "Segera" },
    { href: "/berita", label: "Berita" },
    {
      href: "/dokumentasi",
      label: "Dokumentasi",
      children: [
        {
          href: "/dokumentasi",
          label: "Dokumentasi Kegiatan",
          description: "Catatan & liputan kegiatan",
        },
        {
          href: "/galeri",
          label: "Galeri Foto",
          description: "Kumpulan foto kegiatan",
        },
        {
          href: "/video",
          label: "Video & Reels",
          description: "Reels & story kegiatan",
        },
        {
          href: "/agenda",
          label: "Agenda Kegiatan",
          description: "Jadwal kegiatan mendatang",
        },
      ],
    },
    { href: "/kontak", label: "Kontak" },
  ],
  /** Navigasi sekunder (footer & menu seluler): halaman tata kelola & layanan. */
  publicInfoNav: [
    { href: "/informasi-publik", label: "Pusat Informasi Publik" },
    { href: "/struktur-kepengurusan", label: "Struktur Kepengurusan" },
    { href: "/informasi-publik/laporan", label: "Laporan & Transparansi" },
    { href: "/faq", label: "Pertanyaan Umum (FAQ)" },
    { href: "/pengaduan", label: "Pengaduan & Aspirasi" },
  ],
  /** Navigasi footer kolom "Jelajahi". */
  exploreNav: [
    { href: "/", label: "Beranda" },
    { href: "/profil", label: "Profil Lembaga" },
    { href: "/program", label: "Program & Layanan" },
    { href: "/agenda", label: "Agenda Kegiatan" },
    { href: "/video", label: "Video Kegiatan" },
    { href: "/kontribusi", label: "Fitur Kontribusi" },
    { href: "/berita", label: "Berita" },
    { href: "/dokumentasi", label: "Dokumentasi" },
    { href: "/galeri", label: "Galeri" },
    { href: "/penulis", label: "Tim Penulis" },
  ],
} as const;
