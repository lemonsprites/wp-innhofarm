import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

/** Breadcrumb visual (item terakhir = halaman saat ini, tanpa tautan). */
export function Breadcrumbs({
  items,
  className = "",
  tone = "default",
}: {
  items: Crumb[];
  className?: string;
  tone?: "default" | "onDark";
}) {
  const onDark = tone === "onDark";

  return (
    <nav
      aria-label="Breadcrumb"
      className={`text-sm ${onDark ? "text-emerald-100/75" : "text-stone-500"} ${className}`.trim()}
    >
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li
              key={`${item.label}-${index}`}
              className="flex items-center gap-2"
            >
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={
                    onDark
                      ? "transition-colors hover:text-gold"
                      : "transition-colors hover:text-emerald-700"
                  }
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={
                    isLast ? (onDark ? "text-white" : "text-stone-700") : undefined
                  }
                >
                  {item.label}
                </span>
              )}
              {!isLast ? (
                <span
                  aria-hidden
                  className={onDark ? "text-emerald-200/40" : "text-stone-300"}
                >
                  /
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
