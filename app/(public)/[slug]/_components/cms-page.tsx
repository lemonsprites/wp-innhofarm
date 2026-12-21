import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LocationMap } from "@/components/location-map";
import { WpContent } from "@/components/wp-content";
import { serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { getPageBySlug } from "@/lib/wp";

type Params = PageProps<"/[slug]">["params"];

/** Halaman statis dari WordPress (post type "page"). */
export async function CmsPage({ params }: { params: Params }) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);
  if (!page) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.title,
    description: page.excerpt || siteConfig.description,
    url: `${siteConfig.url}${page.link}`,
    datePublished: page.date,
    dateModified: page.modified,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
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
        <span className="text-stone-700">{page.title}</span>
      </nav>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
        {page.title}
      </h1>

      {page.image ? (
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-sm bg-stone-100">
          <Image
            src={page.image.url}
            alt={page.image.alt}
            fill
            priority
            sizes="(min-width: 896px) 896px, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}

      <div className="mt-10">
        <WpContent html={page.contentHtml} />
      </div>

      {page.slug === "kontak" ? (
        <div className="mt-12">
          <LocationMap />
        </div>
      ) : null}

      <div className="mt-12 border-t border-stone-200 pt-6">
        <Link
          href="/"
          className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
        >
          ← Kembali ke beranda
        </Link>
      </div>
    </article>
  );
}
