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
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-sm bg-emerald-700 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
        >
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
