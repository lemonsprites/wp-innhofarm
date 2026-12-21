/**
 * Konten statis landing company profile lembaga.
 * Mudah diedit tanpa menyentuh komponen. Untuk konten dinamis dari WordPress,
 * gunakan halaman (slug), berita (/berita), dokumentasi, dan galeri.
 */

export interface FeatureItem {
  title: string;
  description: string;
}

export const pillars: FeatureItem[] = [
  {
    title: "Lestari",
    description:
      "Menjaga kelestarian alam dan sumber daya pertanian agar manfaatnya dapat dirasakan generasi mendatang.",
  },
  {
    title: "Mandiri",
    description:
      "Mendorong kemandirian masyarakat melalui pemberdayaan, edukasi, dan penguatan kapasitas lokal.",
  },
  {
    title: "Berkelanjutan",
    description:
      "Membangun kolaborasi dan inovasi yang berkelanjutan di sektor pertanian serta ketahanan pangan Nusantara.",
  },
];

export const programs: FeatureItem[] = [
  {
    title: "Inovasi Pertanian",
    description:
      "Pengembangan praktik dan teknologi pertanian yang adaptif untuk meningkatkan hasil dan kualitas produksi.",
  },
  {
    title: "Pemberdayaan Masyarakat",
    description:
      "Pendampingan dan pelatihan bagi petani serta masyarakat desa agar semakin mandiri secara ekonomi.",
  },
  {
    title: "Ketahanan Pangan",
    description:
      "Penguatan sistem pangan lokal melalui kolaborasi, diversifikasi produksi, dan pengelolaan sumber daya.",
  },
  {
    title: "Kolaborasi Berkelanjutan",
    description:
      "Membangun kemitraan lintas sektor — pemerintah, akademisi, pelaku usaha, dan komunitas.",
  },
];

export const aboutContent = {
  vision:
    "Menjadi lembaga yang mendorong inovasi pertanian, pemberdayaan masyarakat, dan ketahanan pangan yang lestari, mandiri, dan berkelanjutan di Nusantara.",
  missions: [
    "Mendorong inovasi dan penerapan praktik pertanian yang berkelanjutan.",
    "Memberdayakan masyarakat melalui edukasi, pendampingan, dan penguatan kapasitas lokal.",
    "Memperkuat ketahanan pangan melalui kolaborasi lintas sektor.",
    "Membangun kemitraan yang berkelanjutan untuk kesejahteraan bersama.",
  ],
  legal: {
    label: "SK Kemenkumham",
    value: "AHU-0001734.AH.01.12.TAHUN 2026",
  },
} as const;

/** Kontak resmi yayasan (sesuai banner & halaman Kontak WordPress). */
export const contactInfo = {
  addressLines: [
    "Jl. Utama No. 1, Dusun Citutut, Desa Dewasari",
    "Kec. Cijeungjing, Kab. Ciamis, Jawa Barat",
  ],
  phoneDisplay: "0822 1000 6768",
  phoneHref: "tel:+6282210006768",
  whatsappUrl: "https://wa.me/6282210006768",
  email: "mitrainnhofarmnusantara@gmail.com",
  emailHref: "mailto:mitrainnhofarmnusantara@gmail.com",
  /** Koordinat Sekretariat (Google Maps). */
  coordinates: {
    lat: -7.3252638864620545,
    lng: 108.38127955742605,
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=-7.3252638864620545,108.38127955742605",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=-7.3252638864620545,108.38127955742605&hl=id&z=16&output=embed",
} as const;

export type SocialPlatform = "instagram" | "youtube" | "facebook";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  /** Nama akun yang ditampilkan di halaman Kontak. */
  handle: string;
  href: string;
}

/** Akun media sosial resmi yayasan (URL kanonis tanpa parameter pelacakan). */
export const socialMedia: SocialLink[] = [
  {
    platform: "instagram",
    label: "Instagram",
    handle: "@innhofarm",
    href: "https://www.instagram.com/innhofarm",
  },
  {
    platform: "youtube",
    label: "YouTube",
    handle: "@mitrainnhofarmnusantara",
    href: "https://www.youtube.com/@mitrainnhofarmnusantara",
  },
  {
    platform: "facebook",
    label: "Facebook",
    handle: "Yayasan Mitra Innhofarm Nusantara",
    href: "https://www.facebook.com/61589715986772/",
  },
];

/** URL media sosial untuk Organization.sameAs di JSON-LD. */
export const socialMediaUrls: string[] = socialMedia.map((item) => item.href);

export interface ManagementRole {
  role: string;
  /** Nama pengurus — tampil di kartu bila diisi. */
  name?: string;
  description: string;
}

/**
 * Struktur kepengurusan Yayasan (halaman `/struktur-kepengurusan`).
 * Isi `name` pada tiap peran bila nama pengurus sudah tersedia.
 */
export const managementStructure: {
  pembina: ManagementRole[];
  pengawas: ManagementRole[];
  pengurus: ManagementRole[];
  bidang: ManagementRole[];
} = {
  pembina: [
    {
      role: "Dewan Pembina",
      description:
        "Menetapkan kebijakan umum yayasan, memberikan arahan strategis, serta mengawasi pelaksanaan program agar sesuai dengan maksud dan tujuan lembaga.",
    },
  ],
  pengawas: [
    {
      role: "Dewan Pengawas",
      description:
        "Mengawasi pengelolaan yayasan, menelaah laporan program dan keuangan, serta memberikan nasihat kepada Pengurus.",
    },
  ],
  pengurus: [
    {
      role: "Ketua",
      description:
        "Memimpin dan mengoordinasikan pelaksanaan program, mewakili yayasan dalam hubungan kelembagaan, serta memastikan tata kelola berjalan baik.",
    },
    {
      role: "Sekretaris",
      description:
        "Mengelola administrasi, korespondensi, arsip, dan dokumentasi kegiatan yayasan.",
    },
    {
      role: "Bendahara",
      description:
        "Mengelola keuangan yayasan, melakukan pencatatan, serta menyusun laporan penggunaan dana.",
    },
  ],
  bidang: [
    {
      role: "Bidang Program & Pertanian",
      description:
        "Merencanakan dan mendampingi program inovasi pertanian, praktik budidaya berkelanjutan, serta penguatan ketahanan pangan.",
    },
    {
      role: "Bidang Pemberdayaan Masyarakat",
      description:
        "Mengembangkan edukasi, pelatihan, dan pendampingan untuk memperkuat kapasitas masyarakat desa dan petani.",
    },
    {
      role: "Bidang Humas & Kemitraan",
      description:
        "Membangun relasi dengan pemerintah, akademisi, pelaku usaha, dan komunitas, serta mengelola publikasi dan dokumentasi.",
    },
    {
      role: "Bidang Administrasi & Keuangan",
      description:
        "Mendukung operasional yayasan, pengelolaan aset, serta pelaporan administrasi dan keuangan.",
    },
  ],
};

export const managementPrinciples: FeatureItem[] = [
  {
    title: "Kolegial",
    description:
      "Keputusan strategis diambil secara musyawarah oleh organ yayasan sesuai kewenangannya masing-masing.",
  },
  {
    title: "Transparan",
    description:
      "Pengelolaan program dan keuangan dilaporkan secara terbuka kepada organ pengawas dan pembina.",
  },
  {
    title: "Akuntabel",
    description:
      "Setiap program dijalankan dengan pembagian peran yang jelas dan dapat dipertanggungjawabkan.",
  },
];
