import Link from "next/link";

interface EmptyStateProps {
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
}

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}: EmptyStateProps) {
  return (
    <div className="rounded-sm border border-dashed border-stone-300 bg-white p-10 text-center">
      <p className="text-base font-medium text-stone-900">{title}</p>
      {description ? (
        <p className="mt-1 text-sm leading-6 text-stone-600">{description}</p>
      ) : null}
      {actionHref && actionLabel ? (
        <Link
          href={actionHref}
          className="mt-5 inline-flex items-center gap-2 rounded-sm bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
