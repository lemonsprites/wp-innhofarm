import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-24">
      <div className="max-w-md text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-3 text-sm leading-6 text-stone-600">
          Halaman yang Anda cari mungkin sudah dipindahkan atau tidak pernah
          ada.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-emerald-700 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
          >
            Kembali ke beranda
          </Link>
          <Link
            href="/informasi-publik"
            className="inline-flex items-center gap-2 rounded-sm border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-stone-800 transition-colors hover:border-emerald-300 hover:text-emerald-800"
          >
            Informasi Publik
          </Link>
        </div>
      </div>
    </main>
  );
}
