# Innhofarm — Next.js Headless WordPress

Situs resmi **Yayasan Mitra Innhofarm Nusantara**: frontend Next.js 16 dengan konten dari WordPress headless.

- Situs publik: https://innhofarm.org
- CMS WordPress: https://cms.innhofarm.org

## Fitur utama

- **Landing compact** — hero, profil singkat, program, agenda, informasi publik, berita, video, dan galeri.
- **Berita & penulis** — portal berita, kategori/tagar, profil penulis, berita terkait, komentar, dan tombol berbagi.
- **Dokumentasi, Agenda, Video & Galeri** — dikelola dari WP Admin.
  - Video mendukung YouTube/Shorts atau file MP4/WebM, tampil di **Mode Reels** acak dengan scroll vertikal.
  - Thumbnail video otomatis diambil dari frame pertama file lokal bila featured image kosong.
- **Halaman lembaga & legal** — profil, struktur kepengurusan, program, kontribusi (placeholder), informasi publik, FAQ, pengaduan, kontak, kebijakan privasi, dan disclaimer.
- **SEO & AdSense** — metadata, JSON-LD, sitemap, robots, serta slot Google AdSense opsional.
- **Caching & preview** — Cache Components/ISR, revalidasi lewat webhook WordPress, dan Draft Mode.
- **Proteksi media** — proxy `/media`, REST API terkunci untuk publik, dan kontrol unduh media dibatasi.
- **Deploy otomatis** — GitHub Actions membangun standalone bundle lalu mengirimnya ke cPanel.

## Teknologi

- Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript, Tailwind CSS 4
- pnpm 11, Node.js 24
- WordPress REST API + mu-plugin `innhofarm-headless.php` v1.4.0

## Struktur folder

```text
app/
  (public)/                    # Semua halaman publik (beranda, berita, agenda, video, dokumentasi, dll.)
  api/                         # Webhook revalidate, Draft Mode, proxy komentar
  media/[...path]/route.ts     # Proxy media same-origin (Range untuk video + proteksi hotlink)
components/                    # Komponen UI bersama, player video, reels feed, proteksi media
lib/
  site.ts, content.ts          # Identitas situs, navigasi, data statis lembaga
  wp/                          # Client, mapper, sanitizer, SEO, media proxy helpers, queries
wordpress/
  mu-plugins/innhofarm-headless.php  # CPT, meta box, webhook, preview, REST lockdown
  uploads-htaccess.example           # Contoh proteksi hotlink uploads
  deploy-unzip.php                   # Endpoint ekstrak build.zip di cPanel (placeholder token)
.github/                       # Workflow CI/deploy, template PR/issue
CONTRIBUTING.md                # Panduan kontribusi lengkap
```

## Setup lokal

Prasyarat: Node.js 24 (minimal 20.9) dan pnpm 11.20.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Variabel penting di `.env.local`:

| Variabel | Wajib | Keterangan |
| --- | --- | --- |
| `WORDPRESS_API_URL` | ya | Base URL CMS, default `https://cms.innhofarm.org` |
| `WORDPRESS_AUTH_USER` / `WORDPRESS_AUTH_PASSWORD` | ya | User + **Application Password** WordPress. Dipakai semua query karena REST API dikunci untuk pengunjung anonim |
| `REVALIDATE_SECRET` | ya | Secret webhook revalidasi; sama dengan `HEADLESS_REVALIDATE_SECRET` |
| `DRAFT_SECRET` | ya | Secret Draft Mode; sama dengan `HEADLESS_DRAFT_SECRET` |
| `NEXT_PUBLIC_SITE_URL` | ya | Dev `http://localhost:3000`, produksi `https://innhofarm.org`. Di-inline saat build |
| `NEXT_PUBLIC_ADSENSE_*` | tidak | Publisher ID + slot iklan; kosong = iklan nonaktif |
| `NEXT_PUBLIC_SITE_NAME` / `NEXT_PUBLIC_SITE_SHORT_NAME` | tidak | Opsional |

> Di lingkungan sandbox NAT64, jika fetch ke WordPress sering timeout, jalankan perintah Node dengan `NODE_OPTIONS="--no-network-family-autoselection"`.

Perintah pengembangan:

| Perintah | Fungsi |
| --- | --- |
| `pnpm dev` | Server pengembangan |
| `pnpm verify` | Lint + `next typegen` + typecheck |
| `pnpm build` | Build produksi (mengambil data dari WordPress) |
| `pnpm start` | Menjalankan hasil build |

## Setup WordPress

1. **Unggah mu-plugin** `wordpress/mu-plugins/innhofarm-headless.php` ke `wp-content/mu-plugins/` (timpa versi lama).
   - Mu-plugin mendaftarkan CPT **Dokumentasi**, **Agenda**, **Video**, meta box terkait, webhook revalidasi, preview link, dan membatasi REST API konten/media untuk pengunjung anonim.
2. Buka **Settings → Permalinks → Save** agar rewrite CPT aktif.
3. Buat **Application Password** untuk user Editor/Admin, lalu isi di env Next.js.
4. Tambahkan konstanta di `wp-config.php`:

   ```php
   define('HEADLESS_REVALIDATE_URL', 'https://innhofarm.org/api/revalidate');
   define('HEADLESS_REVALIDATE_SECRET', 'sama-dengan-REVALIDATE_SECRET');
   define('HEADLESS_DRAFT_URL', 'https://innhofarm.org/api/draft');
   define('HEADLESS_DRAFT_SECRET', 'sama-dengan-DRAFT_SECRET');

   // Aktifkan setelah frontend live di domain utama:
   // define('HEADLESS_SITE_URL', 'https://innhofarm.org');
   // define('HEADLESS_REDIRECT_ENABLED', true);
   ```

5. **(Disarankan)** Salin `wordpress/uploads-htaccess.example` ke `wp-content/uploads/.htaccess` lewat cPanel File Manager untuk menolak akses langsung/hotlink ke file uploads.

Catatan: setelah REST lockdown aktif, pengunjung anonim yang membuka `/wp-json/wp/v2/posts` akan mendapat `401`. Itu disengaja; server Next.js mengakses data memakai Application Password.

### Konten WordPress

| Menu WP Admin | Tampil di | Catatan |
| --- | --- | --- |
| Posts | `/berita`, `/berita/[slug]` | Gutenberg, Author, Category, Tags, Featured image |
| Pages | `/[slug]` | Slug menentukan URL; halaman `profil` dipakai untuk `/profil` |
| Dokumentasi | `/dokumentasi`, `/dokumentasi/[slug]` | Excerpt, Featured image, Kategori Dokumentasi |
| Agenda | `/agenda`, `/agenda/[slug]` | Meta box **Detail Agenda**: tanggal, waktu, lokasi, mode, tautan |
| Video | `/video`, `/video/galeri`, `/video/[slug]` | URL YouTube/MP4/WebM, durasi, format; featured image opsional (thumbnail otomatis) |
| Media Library | `/galeri` | Unggah foto dengan `parent=0`, isi Alt Text & Caption |
| Users | `/penulis`, `/penulis/[slug]` | Role Admin/Editor/Author; isi Display name & Biographical Info |
| Comments | Detail berita | Komentar masuk berstatus *hold* untuk dimoderasi |

Data statis seperti profil lembaga, struktur kepengurusan, kontak, dan media sosial dikelola di `lib/content.ts` dan `lib/site.ts`.

## Caching, revalidasi & preview

- Query WordPress di `lib/wp/queries/` memakai `'use cache'`, `cacheLife()`, dan `cacheTag()`.
- Webhook WordPress memanggil `POST /api/revalidate` dengan header `x-webhook-secret`; route ini menjalankan `revalidateTag(tag, { expire: 0 })`.
- Draft Mode diaktifkan lewat `/api/draft?secret=...&id=...&type=post|page|dokumentasi|agenda|video`.
- Request WordPress memakai retry otomatis (3 percobaan, timeout 8 detik). Query dokumentasi punya fallback tanpa `_embed=1` dan menampilkan state ramah bila WP sedang gangguan.
- URL lama `/tentang-kami`, `/crowdfunding`, `/reels`, dan `/video/reels` di-redirect ke route barunya. `/admin` diarahkan ke WP Admin.

Tes webhook manual:

```bash
curl -X POST "https://innhofarm.org/api/revalidate" \
  -H "Content-Type: application/json" \
  -H "x-webhook-secret: $REVALIDATE_SECRET" \
  -d '{"action":"save","post_type":"post","slug":"hello-world"}'
```

## Proteksi media & keamanan

- **Proxy media** — URL upload WordPress ditulis ulang menjadi `/media/...` melalui `app/media/[...path]/route.ts`. Proxy mendukung Range untuk video, memvalidasi ekstensi/content-type, dan menolak navigasi langsung maupun hotlink.
- **REST API terkunci** — mu-plugin v1.4.0 menolak akses anonim ke `posts`, `pages`, `media`, `dokumentasi`, `agenda`, `video`, `users`, dan `search`. Semua query Next.js memakai `auth: true`.
- **Frontend** — klik kanan/drag pada media dan area dokumentasi diblokir; artikel dokumentasi ditandai `data-protected-content`; video memakai `controlsList="nodownload noremoteplayback"` dan tanpa PiP; atribut `download` pada tautan konten dihapus.
- **Lapisan origin** — proteksi tambahan lewat `wp-content/uploads/.htaccess` (contoh tersedia di `wordpress/uploads-htaccess.example`).

Proteksi browser bersifat **best-effort**, bukan DRM absolut. File yang tampil di browser tetap bisa diambil lewat DevTools; lapisan utama ada pada proxy, REST lockdown, dan `.htaccess`.

Jangan pernah commit `.env.local`, token deploy, atau kredensial WordPress. Jika token sempat bocor, rotasi segera di server dan GitHub Secrets.

## Google AdSense

1. Isi `NEXT_PUBLIC_ADSENSE_CLIENT` dan slot `NEXT_PUBLIC_ADSENSE_SLOT_BERANDA`, `_BERITA`, `_ARTIKEL`, `_ARSIP` di env/GitHub Secrets.
2. Ganti placeholder `pub-XXXXXXXXXXXXXXXX` di `public/ads.txt` dengan Publisher ID yang sama.
3. Pastikan halaman wajib tersedia di footer: `/profil`, `/kontak`, `/kebijakan-privasi`, dan `/disclaimer`.

Selama Publisher ID kosong/placeholder, script dan slot AdSense tidak dirender.

## Deploy ke cPanel

Push ke `master` menjalankan `.github/workflows/deploy.yml`:

1. `BUILD_STANDALONE=1 pnpm build`
2. Menyusun folder `deploy/` (standalone server, `.next/static`, `public`, `.env.production`)
3. Upload `build.zip` lewat FTP
4. `wordpress/deploy-unzip.php` mengekstrak ke Application root secara clean replace lalu restart Passenger

Yang perlu disiapkan sekali di cPanel:

- **Node.js App**: Node 24, mode Production, Application root `nextapp` (di luar `public_html`), startup file `server.js`, URL `innhofarm.org`.
- **FTP account** khusus deploy dengan direktori `nextapp`.
- **Endpoint** `wordpress/deploy-unzip.php` di docroot `cms.innhofarm.org`; isi `DEPLOY_TOKEN` dan `TARGET_DIR` di server (jangan commit token asli).
- **GitHub Secrets** wajib: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `DEPLOY_URL`, `DEPLOY_TOKEN`, `WORDPRESS_AUTH_USER`, `WORDPRESS_AUTH_PASSWORD`, `REVALIDATE_SECRET`, `DRAFT_SECRET`. Opsional: `FTP_SERVER_DIR`, `FTP_PORT`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_ADSENSE_*`.

Cek cepat setelah deploy: `/ads.txt`, `/admin`, `/kebijakan-privasi`, dan halaman yang berubah.

Jika muncul **503**:

1. Pastikan workflow hijau dan isi `nextapp` memuat `server.js`, `node_modules/next`, `.next/static`, `.env.production`.
2. Pastikan `.htaccess` di `public_html` tidak memuat rewrite WordPress; pertahankan blok CloudLinux Passenger.
3. Restart Node.js App di cPanel, atau jalankan `PORT=3000 node server.js` dari Terminal untuk melihat error startup.

## Kontribusi

Lihat panduan lengkap di [`CONTRIBUTING.md`](./CONTRIBUTING.md). Ringkasnya:

1. Buat branch dari `master` (`feat/`, `fix/`, `docs/`, `refactor/`, `chore/`).
2. Jalankan `pnpm verify` dan `pnpm build` bila mengubah route/data.
3. Gunakan Conventional Commits dan buka PR ke `master` dengan template yang tersedia.
4. Jangan commit secret atau file generated.

## Catatan penting

- **Komentar** dimoderasi di **WP Admin → Comments** (status awal *hold*).
- **Konten Elementor** dari WordPress lama tidak tampil utuh di Next.js; gunakan blok Gutenberg untuk konten baru.
- **SEO plugin** di WordPress memakai SureRank; metadata fallback memakai judul, excerpt, dan `siteConfig`.
- **Nilai `NEXT_PUBLIC_*`** di-inline saat build; rebuild setelah mengubahnya.
