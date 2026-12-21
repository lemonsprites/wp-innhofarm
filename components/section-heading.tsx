import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  id?: string;
  align?: "left" | "center";
  /** Versi lebih rapat untuk beranda. */
  compact?: boolean;
}

/** Heading section seragam: label kecil, judul, deskripsi, aksi opsional. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className = "",
  id,
  align = "left",
  compact = false,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={
        centered
          ? `text-center ${className}`.trim()
          : `flex flex-wrap items-end justify-between gap-5 ${className}`.trim()
      }
    >
      <div className={centered ? "mx-auto max-w-2xl" : "max-w-2xl"}>
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            {eyebrow}
          </p>
        ) : null}
        <h2
          id={id}
          className={
            compact
              ? "mt-1.5 text-balance text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl"
              : "mt-2 text-balance text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
          }
        >
          {title}
        </h2>
        {description ? (
          <p
            className={
              compact
                ? "mt-2 text-pretty text-sm leading-6 text-stone-600"
                : "mt-3 text-pretty text-sm leading-6 text-stone-600 sm:text-base"
            }
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <div className={centered ? "mt-4 flex justify-center" : "shrink-0"}>
          {action}
        </div>
      ) : null}
    </div>
  );
}
