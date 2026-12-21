import { contactInfo } from "@/lib/content";
import { siteConfig } from "@/lib/site";

/**
 * Kartu lokasi Sekretariat: alamat + peta Google Maps (embed tanpa API key)
 * + tombol buka di Google Maps. Dipakai di `/profil` dan `/kontak`.
 */
export function LocationMap({ className = "" }: { className?: string }) {
  const { lat, lng } = contactInfo.coordinates;

  return (
    <div
      id="lokasi"
      className={`overflow-hidden rounded-sm border border-stone-200 bg-white shadow-sm ${className}`}
    >
      <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Lokasi
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900">
              Sekretariat
            </h2>
            <address className="mt-4 space-y-0.5 text-sm not-italic leading-6 text-stone-600">
              {contactInfo.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-3 text-xs text-stone-500">
              Koordinat:{" "}
              <span className="font-medium text-stone-600">
                {lat.toFixed(6)}, {lng.toFixed(6)}
              </span>
            </p>
            <p className="mt-2 text-xs leading-5 text-stone-500">
              Kunjungan mohon dikonfirmasi terlebih dahulu melalui kanal
              kontak resmi.
            </p>
          </div>

          <a
            href={contactInfo.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-sm bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
          >
            Buka di Google Maps <span aria-hidden>↗</span>
          </a>
        </div>

        <div className="relative min-h-72 border-t border-stone-200 lg:min-h-[22rem] lg:border-l lg:border-t-0">
          <iframe
            title={`Peta lokasi Sekretariat ${siteConfig.name}`}
            src={contactInfo.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
