/**
 * Tipe untuk WordPress REST API v2 (WP 5.x/6.x/7.x) beserta tipe hasil normalisasi
 * yang dipakai komponen UI. Hanya field yang benar-benar dipakai yang didefinisikan.
 */

// ---------- Tipe mentah (respons WP REST API) ----------

export interface WpTitleField {
  rendered: string;
  raw?: string;
}

export interface WpContentField {
  rendered?: string;
  raw?: string;
  protected?: boolean;
}

export interface WpTermRaw {
  id: number;
  name: string;
  slug: string;
  taxonomy?: string;
}

export interface WpMediaSize {
  source_url?: string;
  width?: number;
  height?: number;
}

export interface WpMediaRaw {
  id: number;
  source_url: string;
  alt_text?: string;
  caption?: WpContentField;
  date?: string;
  date_gmt?: string;
  title?: WpTitleField;
  post?: number;
  media_details?: {
    width?: number;
    height?: number;
    sizes?: Record<string, WpMediaSize>;
  };
}

export interface WpAuthorRaw {
  id?: number;
  name?: string;
  slug?: string;
  description?: string;
  url?: string;
  link?: string;
  roles?: string[];
  avatar_urls?: Record<string, string>;
}

export interface WpYoastRobots {
  index?: string;
  follow?: string;
}

/** Subset `yoast_head_json` (hanya ada bila plugin Yoast SEO aktif). */
export interface WpYoastHead {
  title?: string;
  description?: string;
  canonical?: string;
  robots?: WpYoastRobots;
  og_title?: string;
  og_description?: string;
  og_type?: string;
  og_image?: Array<{ url?: string; width?: number; height?: number }>;
  article_published_time?: string;
  article_modified_time?: string;
}

export interface WpEmbedded {
  author?: WpAuthorRaw[];
  "wp:featuredmedia"?: WpMediaRaw[];
  "wp:term"?: WpTermRaw[][];
}

export interface WpPostRaw {
  id: number;
  slug: string;
  status: string;
  type?: string;
  date: string;
  date_gmt?: string;
  modified: string;
  modified_gmt?: string;
  link: string;
  title: WpTitleField;
  content: WpContentField;
  excerpt: WpContentField;
  author?: number;
  featured_media?: number;
  categories?: number[];
  tags?: number[];
  parent?: number;
  comment_status?: string;
  _embedded?: WpEmbedded;
  yoast_head_json?: WpYoastHead;
}

export type WpPageRaw = WpPostRaw;

/** CPT "dokumentasi" memiliki bentuk REST yang sama dengan post. */
export type WpDokumentasiRaw = WpPostRaw;

export interface WpAgendaMetaRaw {
  agenda_start?: string;
  agenda_end?: string;
  agenda_time?: string;
  agenda_location?: string;
  agenda_address?: string;
  agenda_mode?: string;
  agenda_link?: string;
}

/** CPT "agenda" dengan meta Detail Agenda dari WordPress. */
export interface WpAgendaRaw extends WpPostRaw {
  meta?: WpAgendaMetaRaw;
}

export interface WpVideoMetaRaw {
  video_url?: string;
  video_duration?: string;
  video_aspect?: string;
}

/** CPT "video" (Reels & Story Kegiatan) dari WordPress. */
export interface WpVideoRaw extends WpPostRaw {
  meta?: WpVideoMetaRaw;
}

/** Field minimal untuk daftar slug (sitemap / generateStaticParams). */
export interface WpEntryRaw {
  slug: string;
  modified?: string;
  modified_gmt?: string;
}

export interface WpTermListRaw {
  id: number;
  name: string;
  slug: string;
  description?: string;
  count?: number;
}

/** Tipe mentah komentar WordPress REST API. */
export interface WpCommentRaw {
  id: number;
  post: number;
  parent?: number;
  author_name?: string;
  date: string;
  date_gmt?: string;
  content?: { rendered?: string };
}

// ---------- Tipe hasil normalisasi (domain aplikasi) ----------

export interface WpTerm {
  id: number;
  name: string;
  slug: string;
}

/** Term lengkap (kategori/tagar) untuk halaman arsip & navigasi. */
export interface WpTermDetail extends WpTerm {
  description: string;
  count: number;
}

/** Komentar yang sudah disetujui (domain aplikasi). */
export interface WpComment {
  id: number;
  postId: number;
  parent: number;
  authorName: string;
  date: string;
  content: string;
}

export interface WpImage {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface WpSeo {
  title?: string;
  description?: string;
  canonical?: string;
  image?: string;
  noindex?: boolean;
  ogType?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

interface WpContentBase {
  id: number;
  slug: string;
  title: string;
  /** Ringkasan teks polos (tanpa HTML). */
  excerpt: string;
  /** HTML konten yang siap disanitasi di komponen WpContent. */
  contentHtml: string;
  /** Tanggal ISO 8601 (UTC). */
  date: string;
  modified: string;
  status: string;
  image: WpImage | null;
  seo: WpSeo | null;
  /** Path publik di situs Next.js, mis. "/berita/judul". */
  link: string;
}

export interface WpAuthor {
  id: number;
  name: string;
  slug: string;
  /** Biographical Info dari profil WordPress (sudah teks polos). */
  description: string;
  /** URL avatar (umumnya Gravatar) bila tersedia. */
  avatarUrl: string | null;
  /** Path halaman profil penulis di situs Next.js. */
  link: string;
  /** Situs web yang diisi di profil WordPress, bila ada. */
  website: string | null;
}

export interface WpPost extends WpContentBase {
  /** Profil penulis dari WordPress; null bila data penulis tidak tersedia. */
  author: WpAuthor | null;
  /** Nama penulis (kompatibilitas); sama dengan author?.name. */
  authorName: string | null;
  categories: WpTerm[];
  tags: WpTerm[];
  /** false bila kolom komentar ditutup di WordPress. */
  commentsOpen: boolean;
}

export interface WpPage extends WpContentBase {
  parent: number;
}

export interface WpDokumentasi extends WpContentBase {
  categories: WpTerm[];
}

export type AgendaMode = "offline" | "online" | "hybrid";
export type AgendaStatus = "upcoming" | "ongoing" | "past";

/** Agenda kegiatan yang dikelola lewat CPT WordPress `agenda`. */
export interface WpAgenda extends WpContentBase {
  /** Tanggal mulai (YYYY-MM-DD, zona Asia/Jakarta). */
  startDate: string;
  /** Tanggal selesai (YYYY-MM-DD), null bila hanya satu hari. */
  endDate: string | null;
  time: string | null;
  location: string | null;
  address: string | null;
  mode: AgendaMode;
  /** Tautan pendaftaran/informasi eksternal (http/https). */
  registrationUrl: string | null;
  status: AgendaStatus;
}

export type VideoAspect = "vertical" | "landscape";

/** Video pendek (Reels/Story) yang dikelola lewat CPT WordPress `video`. */
export interface WpVideo extends WpContentBase {
  videoUrl: string | null;
  duration: string | null;
  aspect: VideoAspect;
}

export interface WpVideoListResult {
  items: WpVideo[];
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
}

export interface WpPostListResult {
  posts: WpPost[];
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
}

export interface WpDokumentasiListResult {
  items: WpDokumentasi[];
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  /** true bila WordPress gagal dihubungi setelah beberapa percobaan. */
  unavailable?: boolean;
}

export interface WpGalleryImage {
  id: number;
  url: string;
  width?: number;
  height?: number;
  alt: string;
  caption: string;
  date: string;
}

export interface WpGalleryResult {
  images: WpGalleryImage[];
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
}

export interface WpSitemapEntry {
  slug: string;
  modified: string;
}

export interface WpPreviewTarget {
  type: "post" | "page" | "dokumentasi" | "agenda" | "video";
  slug: string;
}
