import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { contactInfo } from "@/lib/content";
import { breadcrumbJsonLd, serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface LegalDocumentProps {
  title: string;
  description: string;
  path: string;
  updatedAt: string;
  sections: LegalSection[];
}

/** Template halaman legal statis (Kebijakan Privasi, Disclaimer). */
export function LegalDocument({
  title,
  description,
  path,
  updatedAt,
  sections,
}: LegalDocumentProps) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: `${title} — ${siteConfig.name}`,
      description,
      url: new URL(path, siteConfig.url).toString(),
      inLanguage: "id-ID",
      isPartOf: {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
      },
    },
    breadcrumbJsonLd([
      { name: "Beranda", path: "/" },
      { name: title, path },
    ]),
  ];

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <Breadcrumbs
        items={[{ label: "Beranda", href: "/" }, { label: title }]}
      />

      <header className="mt-6 border-b border-stone-200 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
          Informasi Legal
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-6 text-stone-600 sm:text-base">
          {description}
        </p>
        <p className="mt-4 text-xs text-stone-500">
          Terakhir diperbarui: {updatedAt}
        </p>
      </header>

      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-lg font-semibold tracking-tight text-stone-900">
              {section.heading}
            </h2>
            {section.paragraphs?.map((paragraph, index) => (
              <p
                key={`${section.heading}-p-${index}`}
                className="mt-3 text-sm leading-7 text-stone-700"
              >
                {paragraph}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 ? (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-stone-700 marker:text-emerald-600">
                {section.bullets.map((item, index) => (
                  <li key={`${section.heading}-li-${index}`}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>

      <div className="mt-12 rounded-sm border border-stone-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold tracking-tight text-stone-900">
          Ada pertanyaan?
        </h2>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          Hubungi Sekretariat {siteConfig.name} melalui email{" "}
          <a
            href={contactInfo.emailHref}
            className="text-emerald-700 transition-colors hover:text-emerald-900"
          >
            {contactInfo.email}
          </a>{" "}
          atau telepon/WhatsApp{" "}
          <a
            href={contactInfo.phoneHref}
            className="text-emerald-700 transition-colors hover:text-emerald-900"
          >
            {contactInfo.phoneDisplay}
          </a>
          . Lihat juga{" "}
          <Link
            href="/kontak"
            className="text-emerald-700 transition-colors hover:text-emerald-900"
          >
            halaman Kontak
          </Link>{" "}
          dan{" "}
          <Link
            href="/informasi-publik"
            className="text-emerald-700 transition-colors hover:text-emerald-900"
          >
            Pusat Informasi Publik
          </Link>
          .
        </p>
      </div>
    </article>
  );
}
