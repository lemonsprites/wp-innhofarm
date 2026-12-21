import Image from "next/image";
import Link from "next/link";
import {
  AGENDA_STATUS_CLASS,
  AGENDA_STATUS_LABEL,
} from "@/lib/agenda";
import { formatAgendaDateRange, getAgendaDateParts } from "@/lib/format";
import type { WpAgenda } from "@/lib/wp";

interface AgendaCardProps {
  agenda: WpAgenda;
  priority?: boolean;
}

function AgendaPlaceholder() {
  return (
    <div className="flex h-full items-center justify-center bg-emerald-50">
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-12 w-12 text-emerald-600/70"
      >
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path strokeLinecap="round" d="M8 3v4M16 3v4M3 10h18" />
        <path strokeLinecap="round" d="M8 14h2M14 14h2M8 18h2" />
      </svg>
    </div>
  );
}

export function AgendaCard({ agenda, priority = false }: AgendaCardProps) {
  const dateParts = getAgendaDateParts(agenda.startDate);
  const dateRange = formatAgendaDateRange(agenda.startDate, agenda.endDate);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-stone-200 border-t-2 border-t-gold bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
      <div className="relative aspect-[16/9] overflow-hidden bg-emerald-50">
        {agenda.image ? (
          <Image
            src={agenda.image.url}
            alt={agenda.image.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <AgendaPlaceholder />
        )}

        <div className="absolute left-3 top-3 flex min-w-12 flex-col items-center rounded-sm border border-stone-200 bg-white px-2.5 py-1.5 text-center shadow-sm">
          <span className="text-lg font-semibold leading-none text-emerald-800">
            {dateParts.day}
          </span>
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-stone-500">
            {dateParts.month}
          </span>
        </div>

        <span
          className={`absolute right-3 top-3 rounded-sm px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide shadow-sm ${AGENDA_STATUS_CLASS[agenda.status]}`}
        >
          {AGENDA_STATUS_LABEL[agenda.status]}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
          {dateRange}
        </p>

        <h3 className="text-lg font-semibold leading-snug tracking-tight text-stone-900">
          <Link
            href={agenda.link}
            className="focus:outline-none focus-visible:underline"
          >
            {/* Stretched link: seluruh kartu bisa diklik */}
            <span className="absolute inset-0" aria-hidden />
            {agenda.title}
          </Link>
        </h3>

        {agenda.time || agenda.location ? (
          <ul className="space-y-1 text-xs leading-5 text-stone-500">
            {agenda.time ? (
              <li className="flex items-start gap-1.5">
                <span className="font-semibold text-stone-600">Waktu:</span>
                <span>{agenda.time}</span>
              </li>
            ) : null}
            {agenda.location ? (
              <li className="flex items-start gap-1.5">
                <span className="font-semibold text-stone-600">Lokasi:</span>
                <span>{agenda.location}</span>
              </li>
            ) : null}
          </ul>
        ) : null}

        {agenda.excerpt ? (
          <p className="line-clamp-3 text-sm leading-6 text-stone-600">
            {agenda.excerpt}
          </p>
        ) : null}

        <span
          aria-hidden
          className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-emerald-700"
        >
          Lihat detail <span>→</span>
        </span>
      </div>
    </article>
  );
}
