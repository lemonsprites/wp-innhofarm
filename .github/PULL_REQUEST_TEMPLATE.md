## Ringkasan

Jelaskan tujuan perubahan dan konteks singkatnya.

## Perubahan utama

-
-

## Jenis perubahan

- [ ] `feat`: fitur baru
- [ ] `fix`: perbaikan bug
- [ ] `docs`: dokumentasi
- [ ] `refactor`: refactor tanpa mengubah perilaku
- [ ] `chore` / `perf`: tooling, konfigurasi, atau performa
- [ ] Perubahan WordPress (mu-plugin / permalink / REST / webhook)
- [ ] Perubahan yang memengaruhi deploy / env / GitHub Secrets

## Cara menguji

Jelaskan langkah verifikasi dan hasilnya (sertakan screenshot/log bila relevan):

1.
2.

## Checklist

- [ ] Branch dibuat dari `master` terbaru dan tidak bernama `master`
- [ ] `pnpm verify` lulus (lint + typegen + typecheck)
- [ ] `pnpm build` lulus bila mengubah route, query/data, SEO, atau komponen halaman
- [ ] Diuji di mobile & desktop (tidak ada overflow/regresi layout)
- [ ] Tidak ada secret, `.env.local`, token asli, atau artefak generated yang ikut ter-commit
- [ ] Tag cache & invalidasi webhook diperbarui bila menambah/mengubah query WordPress
- [ ] Perubahan mu-plugin WordPress diuji/diunggah terpisah bila diperlukan (sebutkan di ringkasan)
- [ ] Dokumentasi (`README.md` / `CONTRIBUTING.md`) diperbarui bila ada perubahan perilaku, env, atau alur deploy

## Catatan deploy / WordPress

Tambahkan langkah manual yang diperlukan setelah merge (mis. upload ulang mu-plugin, simpan Permalinks, rotasi secret, atau pengosongan cache), atau tulis "Tidak ada".
