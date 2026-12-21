"use client";

import { useEffect } from "react";

export default function PublicError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[public] Render error:", error);
  }, [error]);

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-24">
      <div className="max-w-md text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
          Terjadi kesalahan
        </p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-stone-900">
          Konten belum bisa dimuat
        </h1>
        <p className="mt-3 text-sm leading-6 text-stone-600">
          Kemungkinan sumber konten sedang tidak dapat diakses. Coba beberapa
          saat lagi.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-7 inline-flex items-center gap-2 rounded-sm bg-emerald-700 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
        >
          Coba lagi
        </button>
      </div>
    </main>
  );
}
