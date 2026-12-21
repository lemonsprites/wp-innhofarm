import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ShareButtons } from "@/components/share-buttons";
import { WpContent } from "@/components/wp-content";
import {
  AGENDA_MODE_LABEL,
  AGENDA_STATUS_CLASS,
  AGENDA_STATUS_LABEL,
} from "@/lib/agenda";
import { formatAgendaDateRange } from "@/lib/format";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { getAgendaBySlug } from "@/lib/wp";

type Params = PageProps<"/agenda/[slug]">["params"];

const ATTENDANCE_MODE: Record<string, string> = {
  offline: "https://schema.org/OfflineEventAttendanceMode",
  online: "https://schema.org/OnlineEventAttendanceMode",
  hybrid: "https://schema.org/MixedEventAttendanceMode",
};

export async function AgendaArticle({ params }: { params: Params }) {
  const { slug } = await params;
  const agenda = await getAgendaBySlug(slug);
  if (!agenda) notFound();

  const canonicalUrl = absoluteUrl(agenda.link);
  const dateRange = formatAgendaDateRange(agenda.startDate, agenda.endDate);

  const locations: Record<string, unknown>[] = [];
  if (agenda.location || agenda.address) {
    locations.push({
      "@type": "Place",
      name: agenda.location || `Sekretariat ${siteConfig.name}`,
      ...(agenda.address ? { address: agenda.address } : {}),
    });
  }
  if (agenda.mode !== "offline" && agenda.registrationUrl) {
    locations.push({
      "@type": "VirtualLocation",
      url: agenda.registrationUrl,
    });
  }

  const eventJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: agenda.title,
    description: agenda.excerpt || siteConfig.description,
    startDate: agenda.startDate,
    ...(agenda.endDate ? { endDate: agenda.endDate } : {}),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode:
      ATTENDANCE_MODE[agenda.mode] ?? ATTENDANCE_MODE.offline,
    ...(locations.length === 1
      ? { location: locations[0] }
      : locations.length > 1
        ? { location: locations }
        : {}),
    ...(agenda.image ? { image: [absoluteUrl(agenda.image.url)] } : {}),
    url: canonicalUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    organizer: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logo-innhofarm.png`,
        width: 288,
        height: 288,
      },
    },
  };

  const jsonLd = [
    eventJsonLd,
    breadcrumbJsonLd([
      { name: "Beranda", path: "/" },
      { name: "Agenda", path: "/agenda" },
      { name: agenda.title, path: agenda.link },
    ]),
  ];

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Beranda", href: "/" },
          { label: "Agenda", href: "/agenda" },
          { label: agenda.title },
        ]}
      />

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`rounded-sm px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide shadow-sm ${AGENDA_STATUS_CLASS[agenda.status]}`}
          >
            {AGENDA_STATUS_LABEL[agenda.status]}
          </span>
          <span className="rounded-sm border border-stone-200 bg-white px-2.5 py-1 font-medium text-stone-600">
            {AGENDA_MODE_LABEL[agenda.mode]}
          </span>
        </div>

        <h1 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl">
          {agenda.title}
        </h1>

        {agenda.excerpt ? (
          <p className="mt-4 text-pretty text-base leading-7 text-stone-600">
            {agenda.excerpt}
          </p>
        ) : null}
      </header>

      <section
        aria-label="Detail jadwal agenda"
        className="mt-8 grid gap-4 rounded-sm border border-stone-200 border-t-2 border-t-gold bg-stone-50 p-5 shadow-sm sm:grid-cols-2 sm:p-6"
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
            Tanggal
          </p>
          <p className="mt-1 text-sm font-medium leading-6 text-stone-900">
            {dateRange}
          </p>
        </div>

        {agenda.time ? (
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
              Waktu
            </p>
            <p className="mt-1 text-sm font-medium leading-6 text-stone-900">
              {agenda.time}
            </p>
          </div>
        ) : null}

        {agenda.location || agenda.address ? (
          <div className="sm:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
              Lokasi
            </p>
            {agenda.location ? (
              <p className="mt-1 text-sm font-medium leading-6 text-stone-900">
                {agenda.location}
              </p>
            ) : null}
            {agenda.address ? (
              <p className="mt-0.5 whitespace-pre-line text-sm leading-6 text-stone-600">
                {agenda.address}
              </p>
            ) : null}
          </div>
        ) : null}
      </section>

      {agenda.registrationUrl ? (
        <div className="mt-5">
          <a
            href={agenda.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
          >
            Informasi &amp; Pendaftaran <span aria-hidden>↗</span>
          </a>
        </div>
      ) : null}

      {agenda.image ? (
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-sm bg-stone-100">
          <Image
            src={agenda.image.url}
            alt={agenda.image.alt}
            fill
            priority
            sizes="(min-width: 896px) 896px, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}

      <div className="mt-10">
        <WpContent html={agenda.contentHtml} />
      </div>

      <div className="mt-12 space-y-5 border-t border-stone-200 pt-6">
        <ShareButtons url={canonicalUrl} title={agenda.title} />
        <div>
          <Link
            href="/agenda"
            className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
          >
            ← Kembali ke daftar agenda
          </Link>
        </div>
      </div>
    </article>
  );
}
