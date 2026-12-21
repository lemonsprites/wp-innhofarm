# Innhofarm — Next.js Headless WordPress

Frontend **Next.js 16 (App Router, Cache Components)** untuk WordPress headless via **WP REST API**.
WordPress tetap menjadi sumber konten (di `WORDPRESS_API_URL`), sementara situs publik dirender oleh Next.js.

## Fitur

- **Data Access Layer** `lib/wp/` — client, types, mapper/normalisasi, queries ber-cache, SEO helper, sanitasi HTML.
- **Cache Components**: `'use cache'` + `cacheLife()` + `cacheTag()` untuk beranda, daftar berita, detail berita, halaman statis, kategori/tagar, komentar, dan sitemap.
- **On-demand revalidation** lewat webhook WordPress → `POST /api/revalidate` (dilindungi secret, pakai `revalidateTag(tag, { expire: 0 })`).
- **Draft Mode preview**: tombol *Preview* di WordPress diarahkan ke `/api/draft?secret=...&id=...&type=post`, banner indikator + tombol keluar.
- **Tampilan adaptasi template nature (Environs)**: palet **primary hijau logo `#1E7042`** (kontras 6.08:1 di atas putih), secondary cream `#F3E0C6`, aksen gold `#F8B864` (hanya badge/dekorasi atau teks gelap, kontras 9.12:1), footer/section gelap `#143F2A`/`#0B281B`; font heading **Jost** + body **Roboto**; topbar email/telepon, hero foto full-width, card bergaris aksen gold, tombol CTA gold di atas gelap. Warna di-override via `@theme` di `app/globals.css` sehingga seluruh komponen lama ikut konsisten.
- **Landing compact lembaga** `/` (versi ringkas/compact): hero foto full-width + overlay hijau, strip identitas/legalitas, profil singkat + 3 pilar (Lestari, Mandiri, Berkelanjutan) — hero & profil dipertahankan; setelahnya section dibuat ringkas: fokus program (4 kartu ringkas), agenda mendatang (maks. 2 baris), akses informasi publik (4 tautan tanpa deskripsi), strip Fitur Kontribusi (tanpa kartu preview), berita terbaru (3 kartu), strip Reels/Video vertikal (3 thumbnail), galeri 6 foto, dan CTA compact. Section dokumentasi terpisah dihapus dari beranda (tautan Dokumentasi tetap ada di heading Galeri & dropdown nav).
- **Fitur Kontribusi placeholder**: `/kontribusi` (fitur kontribusi bertanda **Segera Hadir / Sedang dikembangkan** — belum menerima kontribusi/donasi/pembayaran; berisi status kesiapan, 3 pratinjau program, alur kerja, dan progress bar placeholder tanpa angka fiktif), ditambah section di beranda, badge **Segera** di navigasi, tautan footer, dan entri sitemap. URL lama `/crowdfunding` di-redirect permanen (308) ke `/kontribusi`.
- **Halaman profil & tata kelola**: `/profil` (profil dari WP page + visi/misi/nilai/legalitas + data identitas resmi + peta lokasi sekretariat), `/struktur-kepengurusan` (bagan Dewan Pembina, Pengawas, Pengurus Harian, Bidang + prinsip tata kelola), `/program` (Program & Layanan: cara kerja + 4 fokus program), `/informasi-publik` (Pusat Informasi Publik: identitas/legalitas, daftar dokumen publik + status, prosedur permohonan informasi), `/informasi-publik/laporan` (Laporan & Transparansi: prinsip, area pertanggungjawaban, status laporan), `/faq` (pertanyaan umum dengan accordion + FAQPage JSON-LD), `/pengaduan` (kanal pengaduan & aspirasi + alur penanganan), `/kontak` (route khusus: kartu kontak email/WA/sekretariat, keperluan, peta lokasi).
- **Portal berita**: `/berita` (**landing portal berita**: slideshow sorotan headline, headline pendamping, arsip berita + paginasi), `/berita/kategori` (jelajah semua kategori + tagar), `/berita/kategori/[slug]` & `/berita/tag/[slug]` (arsip taksonomi + paginasi `/page/[page]`), `/berita/[slug]` (detail + **byline penulis** + **kotak profil penulis** + tagar + tombol berbagi + **berita terkait** berbobot kategori/tagar + komentar + JSON-LD Person), `/[slug]` (halaman statis WordPress lainnya).
- **Profil penulis**: `/penulis` (daftar tim penulis) dan `/penulis/[slug]` (+ `/penulis/[slug]/page/[page]`) menampilkan avatar, bio (Biographical Info WordPress), jumlah berita, serta seluruh berita penulis. Byline di artikel dan kartu berita menaut ke halaman profil penulis. Data penulis diambil dari user WordPress role Administrator/Editor/Author memakai Application Password server-side; endpoint `wp/v2/users` tetap diblokir untuk pengunjung anonim.
- **Informasi publik di WordPress**: 3 pengumuman (post) ditambahkan via REST API untuk menautkan pusat informasi publik, kanal pengaduan, dan halaman program.
- **Agenda**: CPT `agenda` yang dikelola dari **WP Admin → Agenda** (didaftarkan mu-plugin, tanpa plugin pihak ketiga). Field: judul, konten Gutenberg, excerpt, featured image, **Tanggal mulai**, **Tanggal selesai** (opsional), **Waktu**, **Lokasi**, **Alamat**, **Mode** (Offline/Online/Hibrida), dan **Tautan pendaftaran/informasi**. Halaman `/agenda` menampilkan agenda mendatang (terdekat lebih dulu) + arsip agenda selesai; detail di `/agenda/[slug]` dengan JSON-LD `Event`; agenda mendatang (maks. 3) otomatis tampil di section beranda.
- **Video (Reels & Story Kegiatan)**: CPT `video` yang dikelola dari **WP Admin → Video**. Field: judul, konten, excerpt (caption), featured image (cover), **URL Video** (tempel tautan YouTube/YouTube Shorts atau pilih file MP4/WebM dari Media Library), **Durasi** (`00:45`), dan **Format** (Vertikal 9:16 / Lanskap 16:9). Halaman `/video` **langsung menampilkan Mode Reels TikTok-style dengan urutan video diacak ulang setiap kali diakses** (render dinamis per request via `connection()`, data video tetap dari cache): feed vertikal full-screen `scroll-snap` satu video per layar, autoplay muted untuk video aktif, kontrol play/pause & mute, dukungan file MP4/WebM maupun YouTube/Shorts via IFrame API, dan scroll tanpa batas dengan menambah siklus video saat mendekati akhir feed. Scrollbar feed dan scroll halaman disembunyikan saat Mode Reels aktif. Bila featured image kosong, thumbnail otomatis diambil dari frame pertama video lokal (MP4/WebM) atau thumbnail YouTube; grid semua video tersedia di `/video/galeri` (+ `/video/galeri/page/[page]`), detail di `/video/[slug]` dengan JSON-LD `VideoObject`, section Reels & Story terbaru di beranda (maks. 3), dan URL lama `/video/reels` serta `/reels` di-redirect 308 ke `/video`.
- **Galeri**: `/galeri` + `/galeri/page/[page]` (ISR) dari Media Library WordPress (`parent=0`) dengan lightbox (client component, keyboard prev/next/Escape).
- **SEO**: `generateMetadata()` per route (canonical, Open Graph, Twitter Card, keywords dari tagar), `sitemap.ts` (termasuk kategori, tagar, berita, dokumentasi, halaman), `robots.ts`, JSON-LD (Organization lengkap dengan logo/alamat/geo, WebSite, AboutPage, NewsArticle dengan keywords/wordCount/publisher logo, CollectionPage + ItemList, BreadcrumbList, WebPage), gambar Open Graph bawaan `public/og-innhofarm.jpg` (1200×630, baseline JPEG dengan logo + foto kegiatan) yang otomatis dipakai semua halaman (fallback untuk berita/dokumentasi tanpa gambar).
- **Berbagi berita**: tombol WhatsApp, Facebook, X, Telegram, LinkedIn, dan salin tautan (`components/share-buttons.tsx`) di halaman detail berita.
- **Komentar**: daftar komentar disetujui dari WordPress + formulir kirim via `POST /api/comments` (proxy ke WP REST, honeypot anti-bot, validasi server, komentar masuk status *hold* untuk dimoderasi di WP Admin). Cache komentar singkat `cacheLife("minutes")` + tag `comments-{postId}`.
- **Google AdSense & monetisasi**: `public/ads.txt`, script global AdSense (`next/script` `afterInteractive`) + meta `google-adsense-account` di `app/layout.tsx`, komponen client `components/ads/ad-banner.tsx` (aman untuk static build, `min-h` anti-CLS, tidak dirender bila env belum diisi), 4 slot (beranda, portal berita, detail berita, arsip kategori/tagar). Halaman wajib review: `/profil`, `/kontak`, `/kebijakan-privasi`, `/disclaimer` (ditautkan di footer + sitemap).
- **Favicon & PWA**: memakai paket favicon dari `temp/favicon/` → `app/favicon.ico`, `app/icon.png` (512), `app/apple-icon.png` (180), `public/icon-192.png`, `public/icon-512.png`, dan `app/manifest.ts` (`/manifest.webmanifest`).
- **Optimasi gambar**: `images.remotePatterns` dari host WordPress + `next/image` untuk featured image dan gambar konten. `images.dangerouslyAllowLocalIP: true` di `next.config.ts` hanya untuk lingkungan sandbox/NAT64 (`64:ff9b::/96`) yang membuat optimizer menolak host remote; akses tetap dibatasi `remotePatterns` (hanya host WordPress + `/wp-content/uploads/**`).
- **Interaktif (framer-motion)**: hero beranimasi + parallax, scroll progress bar, reveal-on-scroll (`components/motion/reveal.tsx`), hover lift kartu (`hover-lift.tsx`), mobile nav dengan `AnimatePresence`, lightbox galeri beranimasi, **slideshow spotlights berita** (`app/(public)/berita/_components/news-spotlight.tsx`: crossfade + zoom halus, auto-advance yang berhenti saat hover/fokus, dot & prev/next) — semuanya menghormati `prefers-reduced-motion`.
- **Branding**: logo INNHOFARM di header/footer (`public/logo-mark.png`, `public/logo-innhofarm.png`), favicon & ikon aplikasi dari `temp/favicon/`, foto kegiatan untuk hero/profil (`public/images/`).
- **Sanitasi HTML**: `sanitize-html` di data layer (`lib/wp/sanitize.ts`, dipanggil dari `lib/wp/mappers.ts` di dalam scope `'use cache'`) lalu dirender dengan `html-react-parser` (`components/wp-content.tsx`).
- **Keamanan WP**: mu-plugin di `wordpress/mu-plugins/innhofarm-headless.php` **v1.4.0** (webhook, preview link, headless redirect opt-in, hardening XML-RPC, dan pembatasan REST API konten/media hanya untuk server Next.js yang terautentikasi).
- **Perlindungan konten & media**: URL upload WordPress ditulis ulang menjadi proxy same-origin `/media/...` (`app/media/[...path]/route.ts`, mendukung Range untuk video), sehingga URL `cms.innhofarm.org/wp-content/uploads/...` tidak tampil di HTML. Pengunjung anonim tidak bisa mengambil REST `posts`, `pages`, `media`, `dokumentasi`, `agenda`, `video`, `users`, atau `search`; frontend memblokir menu konteks/drag pada media dan area dokumentasi, menandai artikel dokumentasi dengan `data-protected-content`, serta menonaktifkan unduhan/PiP pada video (`controlsList`). Untuk lapisan origin, salin `wordpress/uploads-htaccess.example` ke `wp-content/uploads/.htaccess` (hotlink/direct access ditolak; best-effort, bukan DRM absolut).
- **Pintasan admin WordPress**: `/admin`, `/wp-admin`, `/wp-admin/:path*`, dan `/wp-login.php` di-redirect (307) ke WordPress Admin di subdomain CMS (`WORDPRESS_API_URL`), jadi tidak perlu membuka cPanel untuk login. Tersedia juga ikon gembok kecil tersembunyi di footer (`rel="nofollow"`, `href="/admin"`) menuju panel admin.

## Struktur folder

```
app/
  (public)/
    layout.tsx                    # Header/footer + PreviewBanner (Suspense)
    page.tsx                      # Landing compro (+ _components/)
    profil/page.tsx               # Profil + identitas resmi (+ _components/)
    struktur-kepengurusan/page.tsx # Struktur Kepengurusan (+ _components/org-chart.tsx)
    program/page.tsx              # Program & Layanan
    kontribusi/page.tsx           # Fitur Kontribusi placeholder (Segera Hadir / Sedang dikembangkan)
    informasi-publik/page.tsx     # Pusat Informasi Publik + daftar dokumen
    informasi-publik/laporan/page.tsx # Laporan & Transparansi
    faq/page.tsx                  # Pertanyaan Umum (FAQPage JSON-LD)
    pengaduan/page.tsx            # Pengaduan & Aspirasi
    kontak/page.tsx               # Kontak (route khusus + peta lokasi)
    agenda/page.tsx               # Agenda: mendatang + arsip (+ [slug]/_components/agenda-article.tsx)
    video/page.tsx                # Mode Reels default: feed vertikal acak per akses + scroll tanpa batas
    video/galeri/page.tsx         # Galeri Video: grid + paginasi (legacy /video/reels redirect ke /video)
    video/[slug]/page.tsx         # Detail video + JSON-LD VideoObject (+ _components/video-article.tsx)
    berita/page.tsx               # Portal berita: spotlight + headline + arsip (+ _components/)
    berita/kategori/page.tsx      # Jelajah kategori + tagar
    berita/kategori/[slug]/       # Arsip kategori (+ page/[page])
    berita/tag/[slug]/            # Arsip tagar (+ page/[page])
    berita/[slug]/page.tsx        # Detail berita: penulis, tagar, share, berita terkait, komentar (+ _components/)
    penulis/page.tsx              # Daftar tim penulis
    penulis/[slug]/page.tsx       # Profil penulis + berita (+ page/[page])
    dokumentasi/page.tsx          # Daftar dokumentasi (+ page/[page], [slug], _components/)
    galeri/page.tsx               # Galeri (+ page/[page], _components/)
    kebijakan-privasi/page.tsx    # Halaman legal: Kebijakan Privasi (wajib AdSense)
    disclaimer/page.tsx           # Halaman legal: Disclaimer (wajib AdSense)
    [slug]/page.tsx               # Halaman statis WP (+ _components/)
    error.tsx
  api/
    revalidate/route.ts           # Webhook on-demand revalidation dari WordPress
    draft/route.ts                # Aktivasi Draft Mode (preview)
    comments/route.ts             # Proxy kirim komentar ke WordPress (status hold)
  sitemap.ts | robots.ts | manifest.ts | not-found.tsx | layout.tsx | globals.css
components/                       # UI bersama: header/footer, post-card, dokumentasi-card, dokumentasi-grid,
                                  # author-card, author-avatar, social-links, agenda-card, video-card, video-frame,
                                  # reels-feed, gallery-grid (lightbox), pagination (query/path), pillar-cards,
                                  # cta-banner, location-map (peta Google Maps), breadcrumbs, share-buttons,
                                  # page-header, wp-content, preview-banner, skeletons, empty-state
  motion/                         # reveal.tsx, hover-lift.tsx, scroll-progress.tsx (client, framer-motion)
  ads/ad-banner.tsx               # Slot iklan AdSense (client, push di browser)
  legal-document.tsx              # Template halaman Kebijakan Privasi & Disclaimer
  section-heading.tsx | public-page-hero.tsx # Komponen bersama halaman informasi publik
app/favicon.ico                   # favicon (dari temp/favicon)
app/icon.png                      # ikon 512×512
app/apple-icon.png                # apple-touch-icon 180×180
public/icon-192.png | icon-512.png # ikon manifest/PWA
public/logo-mark.png              # emblem logo (header, badge, dst.)
public/logo-innhofarm.png         # logo lengkap (footer)
public/og-innhofarm.jpg           # gambar Open Graph / Twitter bawaan (1200×630, baseline JPEG)
public/ads.txt                    # ads.txt Google AdSense (ganti pub-XXXXXXXXXXXXXXXX)
public/images/                    # foto kegiatan untuk dekorasi hero & profil
.CONTRIBUTING.md                   # Panduan kontribusi, branch, commit, PR, dan deploy
.github/
  workflows/deploy.yml            # Build standalone + deploy FTP ke cPanel (push main)
  workflows/ci.yml                # Lint + typecheck pada pull request
  PULL_REQUEST_TEMPLATE.md
  ISSUE_TEMPLATE/                 # Template laporan bug & permintaan fitur
lib/
  site.ts | content.ts | public-info.ts | format.ts | json-ld.ts | secrets.ts | ads.ts
  authors.ts | agenda.ts | video.ts
  wp/
    client.ts | types.ts | mappers.ts | html.ts | seo.ts | sanitize.ts | preview.ts
    queries/posts.ts | pages.ts | dokumentasi.ts | gallery.ts | categories.ts | tags.ts |
    comments.ts | authors.ts | agenda.ts | video.ts | entries.ts
wordpress/mu-plugins/innhofarm-headless.php  # CPT dokumentasi/agenda/video + webhook + preview + REST lockdown
wordpress/uploads-htaccess.example           # Contoh proteksi hotlink/akses langsung uploads
wordpress/deploy-unzip.php        # Endpoint PHP ekstrak build.zip (upload sekali ke cms docroot)
app/media/[...path]/route.ts      # Proxy media same-origin (Range support) + proteksi hotlink
assets/logo-innho.png             # logo sumber
temp/                             # bahan mentah foto/video (di-.gitignore)
```

## Setup

1. **Environment**: salin `.env.example` → `.env.local`, lalu isi:

   | Variabel | Keterangan |
   | --- | --- |
   | `WORDPRESS_API_URL` | Base URL WordPress/CMS: `https://cms.innhofarm.org` (tanpa trailing slash) |
   | `WORDPRESS_AUTH_USER` / `WORDPRESS_AUTH_PASSWORD` | User + **Application Password** (WP Admin → Users → Profile → Application Passwords) untuk Draft Mode, moderasi komentar, dan profil penulis (`wp/v2/users`). Bukan password login akun |
   | `REVALIDATE_SECRET` | Secret acak (`openssl rand -hex 32`), sama dengan `HEADLESS_REVALIDATE_SECRET` di wp-config.php |
   | `DRAFT_SECRET` | Secret acak berbeda (`openssl rand -hex 32`), sama dengan `HEADLESS_DRAFT_SECRET` di wp-config.php |
   | `NEXT_PUBLIC_SITE_URL` | URL publik Next.js: dev `http://localhost:3000`, produksi `https://innhofarm.org`. Di-inline saat build → rebuild setelah berubah |
   | `NEXT_PUBLIC_SITE_NAME` / `NEXT_PUBLIC_SITE_SHORT_NAME` | Opsional |
   | `NEXT_PUBLIC_ADSENSE_CLIENT` | Publisher ID AdSense `ca-pub-` + 16 digit. Placeholder/kosong = iklan & script nonaktif |
   | `NEXT_PUBLIC_ADSENSE_SLOT_BERANDA` / `_BERITA` / `_ARTIKEL` / `_ARSIP` | Slot ID unit iklan (angka). Kosong = slot tidak dirender |

2. **WordPress**:
  - Salin `wordpress/mu-plugins/innhofarm-headless.php` (versi terbaru 1.4.0) ke `wp-content/mu-plugins/` (**upload ulang/timpa** bila sudah pernah memasang versi lama — versi ini membatasi REST API konten/media untuk pengunjung anonim sehingga semua query Next.js wajib memakai Application Password; juga mendaftarkan CPT `dokumentasi` + taksonomi `kategori_dokumentasi`, CPT `agenda` beserta meta box **Detail Agenda**, CPT `video` beserta meta box **Detail Video** + pemilih Media Library, webhook attachment, term `post_tag` dengan slug, webhook komentar, dan webhook perubahan profil penulis).
  - Setelah menimpa mu-plugin, buka **Settings → Permalinks → Save** sekali agar rewrite CPT aktif. Di WP Admin akan muncul menu **Dokumentasi**, **Agenda**, dan **Video**.
  - Opsional (disarankan): salin `wordpress/uploads-htaccess.example` ke `wp-content/uploads/.htaccess` lewat cPanel File Manager untuk menolak hotlink/akses langsung file uploads. Aturan ini mengizinkan Referer situs publik, CMS, dan localhost; proxy `/media` mengirim Referer situs sehingga media tetap tampil.
   - Tambahkan konstanta di `wp-config.php`:

     ```php
     define('HEADLESS_REVALIDATE_URL', 'https://domain-next-anda.com/api/revalidate');
     define('HEADLESS_REVALIDATE_SECRET', 'sama-dengan-REVALIDATE_SECRET');
     define('HEADLESS_DRAFT_URL', 'https://domain-next-anda.com/api/draft');
     define('HEADLESS_DRAFT_SECRET', 'sama-dengan-DRAFT_SECRET');

     // Aktifkan HANYA setelah frontend Next.js live di domain utama:
     // define('HEADLESS_SITE_URL', 'https://domain-next-anda.com');
     // define('HEADLESS_REDIRECT_ENABLED', true);

     define('DISALLOW_FILE_EDIT', true);
     ```

   - Buat Application Password untuk user editor/admin yang dipakai di env Next.js.
   - Jika WordPress di subdomain (disarankan `cms.domain.com`), pastikan REST API bisa diakses dari server Next.js.

3. **Jalankan**:

   ```bash
   pnpm install
   pnpm dev
   ```

   Sebelum membuka PR, jalankan `pnpm verify` (lint + typegen + typecheck) dan `pnpm build` bila mengubah route/data. Detail alur kontribusi ada di [`CONTRIBUTING.md`](./CONTRIBUTING.md).

### Domain produksi

- **Situs publik (Next.js)**: `https://innhofarm.org`
- **CMS (WordPress)**: `https://cms.innhofarm.org` — *Settings → General* WordPress tetap di subdomain ini.

Saat pindah ke domain utama:

1. Set `NEXT_PUBLIC_SITE_URL=https://innhofarm.org` lalu **rebuild** (nilai `NEXT_PUBLIC_*` di-inline saat build → canonical, sitemap, robots, JSON-LD ikut berubah).
2. `WORDPRESS_API_URL` tetap `https://cms.innhofarm.org`.
3. Di `wp-config.php` ubah `HEADLESS_REVALIDATE_URL` & `HEADLESS_DRAFT_URL` ke `https://innhofarm.org/api/...`.
4. Setelah Next.js live di `innhofarm.org`, aktifkan `HEADLESS_SITE_URL='https://innhofarm.org'` + `HEADLESS_REDIRECT_ENABLED=true` agar pengunjung front-end WP dialihkan 301 ke Next.js.
5. Pastikan domain utama mengarah ke aplikasi Next.js (bukan WordPress lama di `public_html`).
Panduan konten WordPress (Gutenberg, tanpa Elementor)

- **Berita** → menu **Posts**: judul, konten blok Gutenberg, **Author** (pilih penulis), **Category** (bisa lebih dari satu), **Tags**, **Featured image**, excerpt opsional. Tampil di `/berita` (portal: 3 berita terbaru jadi sorotan slideshow, 3 berikutnya jadi headline pendamping, sisanya di arsip) dan `/berita/{slug}`. Untuk tampilan terbaik, unggah **Featured image** lanskap (16:10).
- **Penulis** → menu **Users** di WP Admin: buat/tambah user dengan role **Author**, **Editor**, atau **Administrator**. Isi **Display name** (tampil sebagai nama penulis), **Biographical Info** (bio di kotak penulis & halaman profil), dan avatar Gravatar (email). Slug halaman profil mengikuti *user nicename* WordPress (`/penulis/{slug}`); tanpa login ke WP, author dapat dipilih di panel **Author** pada editor post. User role Subscriber/Contributor tidak ditampilkan di daftar penulis publik.
  - Kategori berita yang disarankan (semua sudah tersedia di WP + deskripsi): **Kegiatan**, **Program**, **Pengumuman**, **Pertanian**, **Pemberdayaan Masyarakat**, **Ketahanan Pangan**, **Kemitraan** → masing-masing punya halaman `/berita/kategori/{slug}` dan terdaftar di `/berita/kategori`.
  - Tagar bawaan: `pertanian-berkelanjutan`, `pemberdayaan-masyarakat`, `ketahanan-pangan`, `kolaborasi`, `pameran`, `legalitas`, `ciamis` → halaman arsip `/berita/tag/{slug}`. Tambah/ubah bebas di WP → **Posts → Tags**.
- **Komentar** → moderasi di WP Admin → **Comments**: komentar dari formulir situs masuk berstatus *Pending* (`hold`), tampil setelah disetujui (*Approve*). Cache komentar 1 menit + webhook mu-plugin untuk invalidasi instan.
- **Halaman statis** → menu **Pages**: slug menentukan URL `/{slug}` (mis. `kontak` untuk `/kontak`).
- **Dokumentasi** → menu **Dokumentasi** (CPT dari mu-plugin): judul, konten Gutenberg, excerpt, **Featured image**, **Kategori Dokumentasi**. Tampil di `/dokumentasi` dan `/dokumentasi/{slug}`.
- **Agenda** → menu **Agenda** di WP Admin (CPT dari mu-plugin): judul, konten Gutenberg, excerpt, **Featured image**, lalu isi meta box **Detail Agenda** — Tanggal mulai (wajib), Tanggal selesai (opsional), Waktu, Lokasi, Alamat/keterangan lokasi, Mode kegiatan, dan Tautan pendaftaran/informasi. Agenda mendatang tampil di `/agenda` dan section beranda; detail di `/agenda/{slug}`. Agenda selesai otomatis masuk arsip **Agenda sebelumnya**.
- **Video (Reels/Story)** → menu **Video** di WP Admin (CPT dari mu-plugin): judul, konten Gutenberg, excerpt (caption), **Featured image** (cover), lalu isi meta box **Detail Video** — URL Video (tempel tautan YouTube/Shorts atau klik **Pilih dari Media Library** untuk file MP4/WebM), Durasi opsional (`00:45`), dan Format (Vertikal/Reels 9:16 atau Lanskap 16:9). Tampil di `/video` dan section beranda; detail di `/video/{slug}`.
- **Galeri** → **Media Library**: unggah foto langsung di Media Library (jangan disisipkan ke post/page/dokumentasi; galeri mengambil attachment dengan `parent=0`). Isi **Alt Text** & **Caption**; urut otomatis terbaru. Tampil di `/galeri`.
- **Profil** → buat Page slug `profil` (fallback: `tentang-kami` / `about`) untuk konten profil lengkap di `/profil`. Visi, misi, nilai (Lestari/Mandiri/Berkelanjutan), dan legalitas dikelola di `lib/content.ts`.
- **Struktur Kepengurusan** → halaman `/struktur-kepengurusan` (nav "Struktur"). Susunan peran (Dewan Pembina, Dewan Pengawas, Ketua/Sekretaris/Bendahara, Bidang) dan prinsip tata kelola dikelola di `lib/content.ts` (`managementStructure`, `managementPrinciples`); isi properti `name` pada tiap peran bila nama pengurus ingin ditampilkan.
- **Konten landing** (pilar, fokus & program, CTA) → edit `lib/content.ts`; hero & meta dari `lib/site.ts` + env `NEXT_PUBLIC_SITE_NAME`.

## Aset & media

- **Logo**: sumber `assets/logo-innho.png`. Turunan yang dipakai aplikasi: `public/logo-mark.png` (emblem saja — header, badge) dan `public/logo-innhofarm.png` (logo lengkap — footer).
- **Favicon & ikon**: paket dari `temp/favicon/` disalin ke `app/favicon.ico`, `app/icon.png` (512×512), `app/apple-icon.png` (180×180), `public/icon-192.png`, `public/icon-512.png`; manifest dibuat di `app/manifest.ts` (`theme_color` mengikuti situs).
- **OG image**: `public/og-innhofarm.jpg` (1200×630, baseline JPEG) berisi logo, headline, dan foto kegiatan untuk preview WhatsApp/media sosial; dipakai sebagai default semua halaman & fallback berita/dokumentasi tanpa gambar.
- **Foto kegiatan** (`temp/`, di-.gitignore): dikompresi ke `public/images/` (`kegiatan-pameran.jpg`, `kegiatan-diskusi.jpg`, `kegiatan-tim.jpg`, `kegiatan-produk.jpg`) untuk dekorasi hero & profil, lalu diunggah ke Media Library WordPress dan dipakai di Dokumentasi & Galeri.
- **Video kegiatan** (2 file MP4 di `temp/`): diunggah ke WordPress dan ditampilkan pada dokumentasi "Dokumentasi Video Kegiatan".
- **Data resmi** (dari banner): alamat Jl. Utama No. 1, Dusun Citutut, Desa Dewasari, Kec. Cijeungjing, Kab. Ciamis, Jawa Barat; Telepon/WA `0822 1000 6768`; Email `mitrainnhofarmnusantara@gmail.com`; SK Kemenkumham `AHU-0001734.AH.01.12.TAHUN 2026`; koordinat Sekretariat `-7.3252638864620545, 108.38127955742605` (dipakai di `lib/content.ts`, footer, CTA, JSON-LD Organization, dan peta di `/profil` & `/kontak` via `components/location-map.tsx`).
- **Media sosial resmi** (`socialMedia` di `lib/content.ts`): Instagram [@innhofarm](https://www.instagram.com/innhofarm), YouTube [@mitrainnhofarmnusantara](https://www.youtube.com/@mitrainnhofarmnusantara), Facebook [Yayasan Mitra Innhofarm Nusantara](https://www.facebook.com/61589715986772/). Tautan tampil di footer, halaman `/kontak` (beserta handle), identitas publik, dan `Organization.sameAs` JSON-LD.

## Google AdSense & monetisasi

1. Isi env di `.env.local` (dev) dan GitHub Secrets (produksi): `NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX` (16 digit) + slot `NEXT_PUBLIC_ADSENSE_SLOT_BERANDA`, `_BERITA`, `_ARTIKEL`, `_ARSIP`. Selama Publisher ID masih placeholder/kosong, script AdSense, meta `google-adsense-account`, dan seluruh slot tidak dirender.
2. Ganti `pub-XXXXXXXXXXXXXXXX` di `public/ads.txt` dengan Publisher ID yang sama (tanpa awalan `ca-`), lalu deploy ulang agar `https://innhofarm.org/ads.txt` dapat diakses.
3. Script global dimuat di `app/layout.tsx` dengan `next/script` `strategy="afterInteractive"`. Slot iklan memakai `components/ads/ad-banner.tsx` (`'use client'`): `adsbygoogle.push({})` hanya berjalan di browser (aman untuk static build) dan setiap slot memakai `min-h-[120px]` untuk mencegah layout shift (CLS).

| Env slot | Posisi |
| --- | --- |
| `NEXT_PUBLIC_ADSENSE_SLOT_BERANDA` | Beranda — setelah bagian Program |
| `NEXT_PUBLIC_ADSENSE_SLOT_BERITA` | Portal `/berita` — setelah sorotan/headline, sebelum "Semua Berita" |
| `NEXT_PUBLIC_ADSENSE_SLOT_ARTIKEL` | Detail berita — setelah konten, sebelum tagar & tombol berbagi |
| `NEXT_PUBLIC_ADSENSE_SLOT_ARSIP` | Arsip `/berita/kategori/[slug]` & `/berita/tag/[slug]` |

**Checklist review AdSense:** halaman wajib tersedia & tertaut di footer — Tentang Kami (`/profil`), Kontak (`/kontak`), Kebijakan Privasi (`/kebijakan-privasi`), Disclaimer (`/disclaimer`); daftarkan domain utama (`innhofarm.org`), bukan subdomain `cms.`; pastikan berita original sudah cukup banyak dan navigasi jelas.

## Cara kerja caching & revalidation

Dengan `cacheComponents: true`, caching bersifat opt-in:

- `lib/wp/queries/*` memakai `'use cache'`, `cacheLife(...)`, dan `cacheTag(...)`:
  - tag `posts` → daftar berita, portal berita, beranda, sitemap; `post-{slug}` → detail berita;
  - tag `pages`, `page-{slug}` → halaman statis & profil;
  - tag `dokumentasi`, `dokumentasi-{slug}` → daftar & detail dokumentasi;
  - tag `agenda`, `agenda-{slug}` → daftar, beranda, detail, & sitemap agenda;
  - tag `video`, `video-{slug}` → daftar, beranda, detail, & sitemap video;
  - tag `galeri` → galeri foto (media library);
  - tag `categories`, `category-{slug}` → daftar & arsip kategori berita;
  - tag `tags`, `tag-{slug}` → daftar & arsip tagar berita;
  - tag `authors`, `author-{slug}` → daftar & profil penulis;
  - tag `comments`, `comments-{postId}` → komentar berita (`cacheLife("minutes")`, revalidate 1 menit).
- WordPress mengirim webhook `POST /api/revalidate` dengan header `x-webhook-secret` saat `save_post`, `before_delete_post`, `edited_term`, `created_term`/`delete_term` (termasuk attachment → tag `galeri`, `post_tag` → tag `tags` + `tag-{slug}`, `kategori_dokumentasi` → tag `dokumentasi`, dan CPT `agenda` → tag `agenda` + `agenda-{slug}`, CPT `video` → tag `video` + `video-{slug}`), perubahan komentar (`wp_insert_comment`, `edit_comment`, `wp_set_comment_status`, `deleted_comment` → tag `comments-{postId}`), serta perubahan profil penulis (`profile_update`, `user_register` → tag `authors`, `author-{slug}`, `posts`).
- Route handler memanggil `revalidateTag(tag, { expire: 0 })` sehingga request berikutnya langsung mengambil data segar.
- Detail berita/halaman/dokumentasi memakai `generateStaticParams` + `ensureStatic = "navigation" (pola ISR Cache Components): slug yang ada diprerender saat build, slug baru di-generate saat pertama diminta lalu disimpan; slug tidak dikenal langsung 404.
- Paginasi `/dokumentasi/page/[page]` & `/galeri/page/[page]` memakai path static (tanpa `searchParams`) agar tetap ISR
- Detail berita & halaman memakai `generateStaticParams` + `<Suspense>` di sekitar `params` (pola ISR Cache Components): slug yang ada diprerender saat build, slug baru dilayani App Shell lalu di-upgrade di background.
- `draftMode()` dicek di dalam fungsi `'use cache'` — saat Draft Mode aktif, semua cache otomatis di-bypass.

**Tes webhook manual:**

```bash
curl -X POST "https://innhofarm.org/api/revalidate" \
  -H "Content-Type: application/json" \
  -H "x-webhook-secret: $REVALIDATE_SECRET" \
  -d '{"action":"save","post_type":"post","slug":"hello-world"}'
```

## Draft Mode / Preview

1. Editor klik **Preview** di WordPress → `preview_post_link` filter mengarahkan ke:
   `/api/draft?secret=<DRAFT_SECRET>&id=<post_id>&type=post` (tipe lain: `dokumentasi`, `agenda`, `video`).
2. Route handler memverifikasi konten ke WordPress dengan Application Password (`context=edit`).
3. Draft Mode diaktifkan, lalu redirect ke path dari data WordPress (`/berita/{slug}`, `/dokumentasi/{slug}`, `/agenda/{slug}`, atau `/video/{slug}`).
4. Banner kuning muncul di atas halaman + tombol **Keluar dari pratinjau**.

Catatan: draft tanpa slug (baru berupa auto-draft) belum bisa dipratinjau lewat `id` sampai WordPress memberi slug — simpan draft terlebih dahulu.

## Cloudflare (opsional)

- Cache `/_next/static/*` (immutable, aman di-cache lama).
- **Bypass cache** untuk `/api/revalidate` dan `/api/draft`.
- Halaman HTML bisa di-cache di edge; revalidasi tag Next.js berjalan di origin.
- Pastikan header `Authorization` (Application Password) tidak diblokir Cloudflare untuk request server Next.js.

## Deploy otomatis ke cPanel via GitHub Actions (FTP)

Workflow `.github/workflows/deploy.yml` berjalan saat push ke branch `main` atau manual (`workflow_dispatch`): install → `BUILD_STANDALONE=1 pnpm build` (output standalone) → typecheck & lint → menyusun `deploy/` (`server.js` + `node_modules` minimal + `.next/static` + `public` + `.env.production` dari Secrets + `tmp/restart.txt`) → **memadatkan `deploy/` menjadi satu `build.zip`** → upload `build.zip` via FTP (lftp) → memanggil endpoint PHP `deploy-unzip.php` (POST + header token) yang **menghapus seluruh isi lama Application root (selain `tmp/` & `build.zip`)**, mengekstrak zip baru, menghapus `build.zip`, lalu restart cPanel Node.js App lewat `tmp/restart.txt`. Jadi source/folder lama yang sudah tidak ada di build baru ikut terhapus (clean replace, bukan sekadar menimpa).

Cara ini hanya mengirim **1 file** lewat FTP (bukan ratusan/ribuan file `node_modules`), jadi jauh lebih cepat di koneksi FTP cPanel.

Workflow menangani tiga jebakan umum deploy Next standalone di cPanel:
- `pnpm-workspace.yaml` memakai `nodeLinker: hoisted` agar `node_modules` standalone berisi file nyata, bukan symlink pnpm (symlink membuat paket seperti `next`/`react` hilang dari zip → 503).
- Symlink yang masih tersisa (mis. `.next/node_modules/postcss-<hash>`) di-dereferensi sebelum zip dibuat, dan isi zip divalidasi (`server.js`, `node_modules/next/package.json`, `.next/static/`, dll.).
- `deploy/server.js` dipaksa bind ke `0.0.0.0` (mengabaikan env `HOSTNAME` dari server yang bisa membuat server gagal listen → 503), dan `scripts.start` di `deploy/package.json` diubah menjadi `node server.js` agar cPanel tidak mencari CLI `next` (di build lokal, `pnpm start` tetap memakai `next start`).

**Penting — Application root di luar `public_html`.** cPanel Node.js Selector menolak Application root `public_html` (`Error Directory "public_html" not allowed`). Gunakan folder terpisah, mis. `nextapp` (`/home/USER/nextapp`). Buat **FTP account khusus deploy** dengan **Directory `nextapp`** agar login FTP langsung berada di root aplikasi (`/` = `nextapp`); workflow default `FTP_SERVER_DIR=/` lalu mengunggah `build.zip` ke `/home/USER/nextapp/build.zip`. Bila memakai FTP account yang root-nya home direktori, isi secret `FTP_SERVER_DIR=/nextapp/`.

**GitHub Secrets** (Settings → Secrets and variables → Actions):

| Secret | Wajib | Keterangan |
| --- | --- | --- |
| `FTP_SERVER` | ya | Hostname FTP cPanel |
| `FTP_USERNAME` / `FTP_PASSWORD` | ya | Kredensial FTP cPanel |
| `FTP_SERVER_DIR` | tidak | Default `/` = root FTP (FTP account yang di-chroot ke `nextapp`). Isi `/nextapp/` bila memakai FTP user home direktori |
| `FTP_PORT` | tidak | Default `21` |
| `DEPLOY_URL` | ya | URL endpoint PHP, mis. `https://cms.innhofarm.org/deploy-unzip.php` |
| `DEPLOY_TOKEN` | ya | Token acak 64 hex — **harus sama** dengan konstanta `DEPLOY_TOKEN` di `wordpress/deploy-unzip.php` |
| `WORDPRESS_API_URL` | tidak | Default `https://cms.innhofarm.org` |
| `WORDPRESS_AUTH_USER` / `WORDPRESS_AUTH_PASSWORD` | ya | User & Application Password WordPress |
| `REVALIDATE_SECRET` / `DRAFT_SECRET` | ya | Sama dengan konstanta di `wp-config.php` |
| `NEXT_PUBLIC_SITE_URL` | tidak | Default `https://innhofarm.org` (di-inline saat build → rebuild bila berubah) |
| `NEXT_PUBLIC_SITE_NAME` / `NEXT_PUBLIC_SITE_SHORT_NAME` | tidak | Opsional |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | tidak | `ca-pub-...` (kosong = iklan nonaktif) |
| `NEXT_PUBLIC_ADSENSE_SLOT_BERANDA` / `_BERITA` / `_ARTIKEL` / `_ARSIP` | tidak | Slot ID unit iklan |

- Workflow menulis `deploy/.env.production` (runtime) dari Secrets — tidak perlu mengisi env manual di cPanel dan file ini tidak masuk git.
- `output: "standalone"` hanya aktif bila `BUILD_STANDALONE=1` (dipakai workflow). Build lokal tetap `pnpm build` + `pnpm start`.
- Untuk deploy lokal/CI manual: `BUILD_STANDALONE=1 pnpm build`, lalu salin isi `.next/standalone` + `.next/static` + `public` ke server dan jalankan `node server.js`.

**Endpoint PHP `wordpress/deploy-unzip.php` (sekali pasang):**
1. Buat token acak: `openssl rand -hex 32` → simpan sebagai GitHub Secret `DEPLOY_TOKEN`.
2. Edit `wordpress/deploy-unzip.php`: ganti `DEPLOY_TOKEN` dengan token tadi dan `TARGET_DIR` dengan path absolut Application root Next.js (mis. `/home/USER/nextapp` — lihat path di cPanel File Manager). **Jangan commit token asli ke git** — setelah upload ke server, biarkan versi repo tetap placeholder (atau edit langsung file di server via cPanel File Manager).
3. Upload file tersebut lewat cPanel File Manager ke docroot subdomain PHP (mis. docroot `cms.innhofarm.org`) dengan nama `deploy-unzip.php`, sehingga URL-nya `https://cms.innhofarm.org/deploy-unzip.php`. Simpan URL itu sebagai GitHub Secret `DEPLOY_URL`. (Butuh PHP ≥ 7.4 dengan ekstensi `ZipArchive`, standar di cPanel.)
4. Endpoint hanya menerima `POST` + header `X-Deploy-Token` (token tidak lewat query string agar tidak tercatat di log), memvalidasi entri zip (menolak path traversal) dan memastikan file inti ada (`server.js`, `package.json`, `node_modules/next/package.json`, `node_modules/react/package.json`) sebelum menghapus apa pun. Setelah valid, seluruh isi `TARGET_DIR` lama dihapus kecuali `tmp/` dan `build.zip`, zip diekstrak, `build.zip` dihapus, lalu `tmp/restart.txt` diperbarui untuk restart Passenger.
5. Cek cepat: buka URL endpoint di browser (GET) → harus membalas `405 Metode harus POST.`; artinya script aktif dan tidak bisa dipicu lewat URL biasa. Untuk keamanan ekstra, rename file setelah tidak dipakai.

**Persiapan awal (sekali saja, sebelum deploy pertama):**
1. Backup lalu kosongkan file WordPress lama di `public_html` (`index.php`, `wp-admin/`, `wp-includes/`, `wp-content/`, `wp-config.php`) — `public_html` bukan lagi root aplikasi. **Jangan hapus** `cgi-bin/`, `.well-known/`, dan folder docroot subdomain `cms.innhofarm.org` (cek menu **Domains** untuk memastikan path-nya). Di `public_html/.htaccess`, hapus blok `# BEGIN WordPress ... # END WordPress`, tetapi **pertahankan** blok `# DO NOT REMOVE. CLOUDLINUX PASSENGER CONFIGURATION BEGIN ... END`.
2. cPanel → **FTP Accounts** → Add FTP Account: isi **Directory** `nextapp` (user FTP akan langsung berada di `/home/USER/nextapp`, terbaca `/` di klien FTP), izin Read/Write. Simpan sebagai secrets `FTP_USERNAME` & `FTP_PASSWORD` (boleh juga mengubah directory FTP account lama menjadi `nextapp`).
3. cPanel → **Setup Node.js App** → Create Application:
   - **Node.js version**: 24 (≥ 20.9) · **Application mode**: Production
   - **Application root**: `nextapp` (harus di luar `public_html` — `public_html` ditolak cPanel)
   - **Application URL**: `innhofarm.org` dengan path `/`
   - **Application startup file**: `server.js`
4. Simpan, lalu jalankan restart sekali (bila diminta folder belum ada, buat dulu folder `nextapp` lewat File Manager). Upload berikutnya restart otomatis lewat `nextapp/tmp/restart.txt`.
5. Verifikasi setelah deploy: `https://innhofarm.org/ads.txt`, `https://innhofarm.org/admin` (redirect ke WP Admin), `https://innhofarm.org/kebijakan-privasi`.

**Troubleshooting 503 "Service Unavailable" di `innhofarm.org`:**
1. Pastikan GitHub Actions terakhir hijau dan step ekstraksi membalas `{"ok":true,...}`. Di `/home/USER/nextapp` harus ada `server.js`, `node_modules/next/package.json`, `node_modules/react/package.json`, `.next/static/`, `.env.production`, dan tidak ada `build.zip`.
2. Pastikan `.htaccess` di `public_html` sudah tidak memuat rewrite WordPress; hanya blok CloudLinux Passenger (plus handler PHP bila mau) yang tersisa.
3. Klik **RESTART** di cPanel → Setup Node.js App setelah deploy. Bila `server.js` di server masih versi lama, workflow terbaru sudah memaksa bind `0.0.0.0`; alternatif cepat: tambah Environment Variable `HOSTNAME` = `0.0.0.0` di cPanel lalu restart.
4. Bila masih 503, buka cPanel Terminal lalu jalankan `source /home/USER/nodevenv/nextapp/24/bin/activate && cd /home/USER/nextapp && PORT=3000 node server.js` untuk melihat error startup yang sebenarnya.

Catatan keamanan: `.env.production` dan `server.js` berada di root aplikasi `nextapp` (di luar `public/`) sehingga tidak disajikan sebagai file statis — jangan memindahkannya ke `public/`.

## Kontribusi

Panduan lengkap ada di [`CONTRIBUTING.md`](./CONTRIBUTING.md). Ringkasnya:

1. Buat branch dari `main` dengan prefix `feat/`, `fix/`, `docs/`, `refactor/`, atau `chore/`.
2. Jalankan `pnpm verify` dan `pnpm build` bila mengubah route/data sebelum membuka PR.
3. Gunakan Conventional Commits, lalu buka PR ke `main` memakai template `.github/PULL_REQUEST_TEMPLATE.md`.
4. Jangan pernah commit `.env.local`, token deploy, atau kredensial WordPress. Jika token sempat bocor, rotasi segera.

## Catatan penting

- **Resiliensi fetch WordPress**: `lib/wp/client.ts` melakukan retry otomatis (timeout 8 detik, hingga 3 percobaan, backoff eksponensial) untuk gangguan jaringan/5xx/429/408. Query dokumentasi mencoba ulang tanpa `_embed=1` dan menampilkan pesan ramah alih-alih error boundary bila WordPress tetap tidak dapat dihubungi; kegagalan sementara tidak di-cache agar pulih otomatis.
- **AdSense**: jangan hardcode Publisher ID di kode — gunakan env `NEXT_PUBLIC_ADSENSE_*` (build-time) dan ganti `pub-XXXXXXXXXXXXXXXX` di `public/ads.txt`. Slot iklan tidak muncul sampai Publisher ID valid (format `ca-pub-` + 16 digit) dan slot berupa angka.
- **Moderasi komentar**: semua komentar dari formulir situs disimpan ke WordPress dengan status `hold` (menunggu persetujuan admin di **WP Admin → Comments**). Bila ingin komentar langsung tampil tanpa moderasi, ubah `status: "hold"` menjadi `status: "approve"` di `app/api/comments/route.ts` (risiko spam, gunakan dengan hati-hati). Tanpa mu-plugin versi terbaru, komentar yang disetujui tetap muncul dalam ±1 menit; dengan webhook komentar dari mu-plugin, invalidasi langsung.
- **SEO & metadata**: canonical, Open Graph (`/og-innhofarm.jpg` 1200×630 untuk halaman umum & fallback; featured image untuk berita/dokumentasi), `og:image:secure_url`, Twitter Card `summary_large_image`, `keywords` + `article:tag` dari tagar, JSON-LD (Organization lengkap dengan slogan/knowsAbout/areaServed, WebSite, NewsArticle, FAQPage, ContactPage, CollectionPage + ItemList, BreadcrumbList), serta `sitemap.xml` yang mencakup `/berita/kategori`, seluruh `/berita/kategori/{slug}` & `/berita/tag/{slug}`, `/kontribusi`, dan halaman informasi publik. Halaman paginasi arsip memakai `noindex, follow` + canonical sendiri.
- **Elementor**: halaman yang ada di WordPress saat ini (Home, About, Services, Contact) dibangun dengan Elementor. `content.rendered` berisi HTML Elementor yang bergantung pada CSS Elementor/Astra, sehingga tampilannya tidak akan utuh di Next.js. Disarankan membuat ulang halaman statis tersebut sebagai komponen Next.js (seperti beranda) atau memakai blok Gutenberg standar untuk halaman baru.
- **SEO plugin**: situs memakai SureRank, yang tidak mengekspos field Yoast/Rank Math di REST API. `lib/wp/mappers.ts` sudah mendukung `yoast_head_json` bila nanti dipakai; tanpa itu metadata memakai judul + excerpt + `siteConfig`. Untuk mapping plugin lain, edit `mapYoast()` dan `lib/wp/seo.ts`.
- **Prefix `data-*`/`style`** pada konten: dipertahankan di sanitizer agar blok Gutenberg tetap rapi; konten berasal dari editor tepercaya.
- **Hardening WordPress**: pindahkan admin ke subdomain terpisah, batasi `/wp-login.php` & `/wp-admin` via Cloudflare Access/IP allowlist, matikan XML-RPC (sudah di mu-plugin), gunakan HTTPS + Application Password.
