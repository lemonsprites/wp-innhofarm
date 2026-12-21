import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WpContent } from "@/components/wp-content";
import { formatDate, readingTime } from "@/lib/format";
import { absoluteUrl, serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { getDokumentasiBySlug } from "@/lib/wp";

type Params = PageProps<"/dokumentasi/[slug]">["params"];

export async function DokumentasiArticle({ params }: { params: Params }) {
  const { slug } = await params;
  const item = await getDokumentasiBySlug(slug);
  if (!item) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.title,
    description: item.excerpt || undefined,
    datePublished: item.date,
    dateModified: item.modified,
    image: item.image ? [absoluteUrl(item.image.url)] : undefined,
    articleSection: item.categories[0]?.name,
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}${item.link}`,
    },
  };

  return (
    <article
      data-protected-content
      className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
        <Link href="/" className="transition-colors hover:text-emerald-700">
          Beranda
        </Link>
        <span aria-hidden className="mx-2">
          /
        </span>
        <Link
          href="/dokumentasi"
          className="transition-colors hover:text-emerald-700"
        >
          Dokumentasi
        </Link>
      </nav>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
          {item.categories.map((category) => (
            <span
              key={category.id}
              className="rounded-sm bg-emerald-50 px-2.5 py-1 font-medium text-emerald-800"
            >
              {category.name}
            </span>
          ))}
          <time dateTime={item.date}>{formatDate(item.date)}</time>
          <span aria-hidden>·</span>
          <span>{readingTime(item.contentHtml)}</span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl">
          {item.title}
        </h1>
      </header>

      {item.image ? (
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-sm bg-stone-100">
          <Image
            src={item.image.url}
            alt={item.image.alt}
            fill
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}

      <div className="mt-10">
        <WpContent html={item.contentHtml} />
      </div>

      <div className="mt-12 border-t border-stone-200 pt-6">
        <Link
          href="/dokumentasi"
          className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
        >
          ← Kembali ke dokumentasi
        </Link>
      </div>
    </article>
  );
}
