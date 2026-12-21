import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { WpDokumentasi } from "@/lib/wp";

interface DokumentasiCardProps {
  item: WpDokumentasi;
  priority?: boolean;
}

export function DokumentasiCard({
  item,
  priority = false,
}: DokumentasiCardProps) {
  const category = item.categories[0];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-stone-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
      <div className="relative aspect-[16/10] overflow-hidden bg-emerald-50">
        {item.image ? (
          <Image
            src={item.image.url}
            alt={item.image.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-emerald-100 via-emerald-50 to-amber-50">
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-10 w-10 text-emerald-600/70"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm7 0v5h5M9 13h6M9 17h4"
              />
            </svg>
          </div>
        )}

        {category ? (
          <span className="absolute left-3 top-3 rounded-sm bg-white/90 px-2.5 py-1 text-[11px] font-medium text-emerald-800 shadow-sm backdrop-blur">
            {category.name}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-xs text-stone-500">
          <time dateTime={item.date}>{formatDate(item.date)}</time>
        </p>

        <h3 className="text-lg font-semibold leading-snug tracking-tight text-stone-900">
          <Link
            href={item.link}
            className="focus:outline-none focus-visible:underline"
          >
            <span className="absolute inset-0" aria-hidden />
            {item.title}
          </Link>
        </h3>

        {item.excerpt ? (
          <p className="line-clamp-3 text-sm leading-6 text-stone-600">
            {item.excerpt}
          </p>
        ) : null}

        <span
          aria-hidden
          className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-emerald-700"
        >
          Lihat dokumentasi <span>→</span>
        </span>
      </div>
    </article>
  );
}
