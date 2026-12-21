# Panduan Kontribusi

Terima kasih sudah ingin berkontribusi pada frontend **Innhofarm** (Next.js 16 + headless WordPress). Panduan ini menjaga agar perubahan mudah direview, aman, dan konsisten dengan arsitektur repo.

## 1. Alur kerja Git

- Jangan commit langsung ke `master`. Semua perubahan masuk lewat **Pull Request (PR)** ke `master`.
- Selalu mulai dari `master` terbaru:

  ```bash
  git checkout master
  git pull origin master
  git checkout -b feat/nama-fitur
  ```

- Format nama branch:
  - `feat/<ringkas-fitur>` — fitur baru, mis. `feat/video-reels`
  - `fix/<ringkas-bug>` — perbaikan bug, mis. `fix/dokumentasi-fetch`
  - `docs/<ringkas-dokumen>` — dokumentasi
  - `refactor/<ringkas-refactor>` — perubahan struktur tanpa mengubah perilaku
  - `chore/<ringkas-tugas>` — tooling, dependensi, konfigurasi
  - `perf/<ringkas-perf>` — optimasi performa
- Gunakan **Conventional Commits** untuk pesan commit:
  - `feat(video): tambah mode reels acak`
  - `fix(wp): stabilkan fetch dokumentasi`
  - `docs: tambah panduan kontribusi`
  - `chore(ci): tambah workflow lint dan typecheck`
- Pisahkan perubahan besar menjadi commit yang logis bila memungkinkan; hindari commit campuran yang sulit direview.
- Satu PR sebaiknya fokus pada satu tujuan. Jika ada perubahan besar yang tidak terkait, pecah menjadi PR terpisah.

## 2. Mulai mengembangkan secara lokal

Prasyarat: **Node.js 24** (minimal 20.9) dan **pnpm 11.20** (lihat `packageManager` di `package.json`).

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Isi variabel di `.env.local` sesuai kebutuhan. Mu-plugin v1.4.0 membatasi REST API konten/media untuk pengunjung anonim, jadi semua query Next.js (berita, halaman, dokumentasi, agenda, video, galeri, penulis) membutuhkan `WORDPRESS_AUTH_USER` + `WORDPRESS_AUTH_PASSWORD` (Application Password WordPress) agar data tampil. Penjelasan lengkap setiap env ada di bagian **Setup** pada [`README.md`](./README.md).

> Di lingkungan sandbox yang memakai NAT64, bila fetch ke WordPress sering timeout, jalankan perintah Node dengan `NODE_OPTIONS="--no-network-family-autoselection"`.

### Perintah penting

| Perintah | Fungsi |
| --- | --- |
| `pnpm dev` | Server pengembangan Next.js |
| `pnpm lint` | ESLint seluruh repo |
| `pnpm typecheck` | Generate tipe route (`next typegen`) lalu `tsc --noEmit` |
| `pnpm verify` | `pnpm lint && pnpm typecheck` — wajib sebelum PR |
| `pnpm build` | Build produksi; **mengambil data dari WordPress**, jalankan bila mengubah route/query/komponen data |
| `pnpm start` | Menjalankan hasil build produksi secara lokal |

## 3. Konvensi kode & arsitektur

- **Next.js 16 App Router + Cache Components**: baca dokumentasi di `node_modules/next/dist/docs/` bila memakai API baru yang berbeda dari pengetahuan umum. Jangan menambah pola caching lama (`export const revalidate`, `unstable_cache`, dsb.) tanpa alasan kuat.
- **Data WordPress** ada di `lib/wp/`:
  - Tambah tipe di `lib/wp/types.ts`.
  - Tambah mapper di `lib/wp/mappers.ts`.
  - Tambah query di `lib/wp/queries/*.ts` dengan `'use cache'`, `cacheLife(...)`, dan `cacheTag(...)`.
  - Semua request WP harus lewat `wpFetch` di `lib/wp/client.ts` agar retry/timeout/auth konsisten. Endpoint konten/media yang dilindungi mu-plugin (`posts`, `pages`, `media`, `dokumentasi`, `agenda`, `video`, `users`) wajib memakai `auth: true`.
  - URL media dari WordPress diproses lewat `toMediaProxyUrl` / `rewriteWpMediaUrls` di `lib/wp/media.ts` agar menjadi path proxy `/media/...`; jangan render URL `cms.innhofarm.org/wp-content/uploads/...` langsung di halaman.
  - Proxy media ada di `app/media/[...path]/route.ts` (mendukung Range video, validasi ekstensi/content-type, tolak navigasi langsung & hotlink). Perlindungan browser ada di `components/media-protection.tsx`; halaman dokumentasi ditandai `data-protected-content`, dan video memakai `controlsList="nodownload noremoteplayback"`.
  - Jika menambah tag cache baru, daftarkan invalidasi webhook-nya di `app/api/revalidate/route.ts` dan (bila perlu) hook di `wordpress/mu-plugins/innhofarm-headless.php`.
  - Preview/draft: perbarui `lib/wp/preview.ts` dan `app/api/draft/route.ts`.
  - SEO: perbarui `lib/wp/seo.ts`, `lib/json-ld.ts`, dan `app/sitemap.ts` bila menambah jenis konten/route.
- **UI & desain**:
  - Palet mengikuti token di `app/globals.css` (hijau primary `#1E7042`, cream, gold, forest); heading **Jost**, body **Roboto**; sudut tajam memakai `rounded-sm`.
  - Utamakan komponen server; gunakan `'use client'` hanya untuk interaksi/framer-motion.
  - Pastikan responsif di mobile & desktop, aksesibel (label, `aria-*`, alt, fokus keyboard), dan gambar memakai `next/image` dengan host yang sudah ada di `images.remotePatterns` (`next.config.ts`).
  - Hindari menambah aset besar ke repo; letakkan foto/video mentah di `temp/` yang sudah di-.gitignore atau di Media Library WordPress.
- **Keamanan**:
  - **Jangan pernah commit** `.env.local`, `.env.production`, kredensial FTP, Application Password, `DEPLOY_TOKEN`, atau secret webhook/draft. `.env.example` hanya berisi placeholder.
  - `wordpress/deploy-unzip.php` di repo wajib berisi placeholder; token asli hanya di server cPanel dan GitHub Secrets.
  - Sanitasi HTML hanya untuk konten WordPress tepercaya; jangan melemahkan `sanitize-html` tanpa diskusi.
  - Jika menemukan secret yang bocor di riwayat git, segera rotasi nilai di server/WordPress/GitHub Secrets dan laporkan di PR/issue tanpa menyalin nilainya.
- **WordPress (mu-plugin)**:
  - Perubahan CPT, meta box, webhook, preview, atau pembatasan REST ada di `wordpress/mu-plugins/innhofarm-headless.php`.
  - Naikkan versi di header file mu-plugin, catat perubahan di PR, dan ingat bahwa reviewer/pemilik repo harus mengunggah ulang file ke `wp-content/mu-plugins/` serta membuka **Settings → Permalinks → Save**.
  - Bila mengubah endpoint yang dilindungi, pastikan semua query Next.js yang memanggilnya memakai Application Password (`auth: true`) agar tidak terkena 401.
  - Proteksi uploads WordPress tersedia di `wordpress/uploads-htaccess.example` (disalin manual ke `wp-content/uploads/.htaccess`); ini best-effort dan bukan pengganti kontrol akses server.
  - Uji endpoint REST yang relevan (`/wp-json/wp/v2/<cpt>`) setelah perubahan.

## 4. Sebelum membuka Pull Request

1. Pastikan branch sudah sinkron dengan `master` dan tidak mengandung perubahan di luar cakupan.
2. Jalankan:

   ```bash
   pnpm verify
   pnpm build
   ```

   `pnpm build` wajib untuk perubahan route, query data, metadata/SEO, atau komponen yang dirender di halaman.
3. Uji manual minimal:
   - halaman yang berubah di desktop dan mobile;
   - dark/light state, keyboard/fokus, dan tidak ada overflow horizontal;
   - route terkait (termasuk redirect/404 bila relevan);
   - bila menyentuh WordPress, cek data tampil dari CMS dan webhook revalidasi bekerja.
4. Pastikan tidak ada file sensitif/generated yang ikut ter-stage:

   ```bash
   git status
   git diff --check
   ```

5. Push branch lalu buka PR ke `master` menggunakan template PR. Isi ringkasan, jenis perubahan, langkah pengujian, bukti (screenshot/log), serta checklist keamanan & WordPress.

## 5. Review, merge, dan deploy

- PR harus melewati workflow **CI** (`pnpm lint` + `pnpm typecheck`).
- Minimal satu reviewer harus menyetujui sebelum merge; selesaikan komentar review terlebih dahulu.
- Merge ke `master` akan memicu `.github/workflows/deploy.yml` yang membangun standalone bundle dan mengunggahnya ke cPanel. Pastikan perubahan WordPress (mu-plugin, permalink, env) sudah siap sebelum merge bila diperlukan agar situs tidak menampilkan fitur tanpa backend.
- Setelah deploy, cek cepat halaman utama dan endpoint/route yang berubah. Untuk perubahan konten WordPress, kosongkan cache lewat webhook atau tunggu `cacheLife` bila webhook belum aktif.

## 6. Melaporkan bug / mengusulkan fitur

Gunakan template issue di `.github/ISSUE_TEMPLATE/`:

- **Bug report**: langkah reproduksi, URL/route, perilaku yang diharapkan vs terjadi, browser/device, screenshot/log (tanpa data sensitif).
- **Feature request**: masalah yang ingin diselesaikan, usulan solusi, dan dampak ke WordPress/cache/deploy.

Untuk pertanyaan keamanan yang sensitif, jangan menulis detail eksploit atau kredensial di issue publik.
