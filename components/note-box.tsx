import type { ReactNode } from "react";

interface NoteBoxProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Kotak "Catatan" untuk informasi yang bersifat umum, belum tersedia, atau
 * akan diperbarui. Dibedakan dari kartu biasa agar transparan kepada publik.
 */
export function NoteBox({
  title = "Catatan",
  children,
  className = "",
}: NoteBoxProps) {
  return (
    <aside
      role="note"
      className={`rounded-sm border border-amber-200 bg-amber-50/70 p-4 sm:p-5 ${className}`}
    >
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-900">
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-4 w-4 shrink-0"
        >
          <circle cx="12" cy="12" r="9" />
          <path strokeLinecap="round" d="M12 8h.01M11 12h1v4h1" />
        </svg>
        {title}
      </p>
      <div className="mt-2 space-y-2 text-sm leading-6 text-stone-700">
        {children}
      </div>
    </aside>
  );
}
