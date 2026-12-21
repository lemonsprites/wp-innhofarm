import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

async function disableDraftMode() {
  "use server";
  const draft = await draftMode();
  draft.disable();
  redirect("/");
}

/** Banner indikator Draft Mode; render di dalam <Suspense> karena membaca cookies. */
export async function PreviewBanner() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;

  return (
    <div
      role="status"
      className="sticky top-0 z-50 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-b border-amber-300 bg-amber-100 px-4 py-2.5 text-sm text-amber-950"
    >
      <span>
        <strong className="font-semibold">Mode pratinjau aktif</strong> — konten
        draft/pratinjau ditampilkan tanpa cache.
      </span>
      <form action={disableDraftMode}>
        <button
          type="submit"
          className="rounded-sm border border-amber-400 bg-white px-3 py-1 text-xs font-medium text-amber-900 transition-colors hover:bg-amber-50"
        >
          Keluar dari pratinjau
        </button>
      </form>
    </div>
  );
}
