import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdBanner } from "@/components/ads/ad-banner";
import { AuthorCard } from "@/components/author-card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ShareButtons } from "@/components/share-buttons";
import { WpContent } from "@/components/wp-content";
import { formatDate, readingTime } from "@/lib/format";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { getPostBySlug } from "@/lib/wp";
import { PostComments } from "./post-comments";
import { RelatedPosts } from "./related-posts";

type Params = PageProps<"/berita/[slug]">["params"];

function countWords(html: string): number {
  const text = html.replace(/<[^>]+>/g, " ").trim();
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

/**
 * Konten berita. Meng-await `params` di dalam batas <Suspense> (lihat page.tsx)
 * agar Cache Components bisa membuat static shell + upgrade ISR per slug.
 */
export async function PostArticle({ params }: { params: Params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const canonicalUrl = absoluteUrl(post.link);
  const primaryCategory = post.categories[0];
  const keywords = post.tags.map((tag) => tag.name);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    description: post.excerpt || undefined,
    datePublished: post.date,
    dateModified: post.modified,
    inLanguage: "id-ID",
    isAccessibleForFree: true,
    wordCount: countWords(post.contentHtml),
    keywords: keywords.length > 0 ? keywords.join(", ") : undefined,
    image: post.image
      ? [
          {
            "@type": "ImageObject",
            url: absoluteUrl(post.image.url),
            ...(post.image.width && post.image.height
              ? { width: post.image.width, height: post.image.height }
              : {}),
          },
        ]
      : undefined,
    articleSection: primaryCategory?.name,
    author: post.author
      ? {
          "@type": "Person",
          name: post.author.name,
          url: absoluteUrl(post.author.link),
          ...(post.author.description
            ? { description: post.author.description }
            : {}),
          ...(post.author.avatarUrl ? { image: post.author.avatarUrl } : {}),
        }
      : {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
    publisher: {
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
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  const breadcrumbLdItems = [
    { name: "Beranda", path: "/" },
    { name: "Berita", path: "/berita" },
    ...(primaryCategory
      ? [
          {
            name: primaryCategory.name,
            path: `/berita/kategori/${primaryCategory.slug}`,
          },
        ]
      : []),
    { name: post.title, path: post.link },
  ];
  const jsonLd = [articleJsonLd, breadcrumbJsonLd(breadcrumbLdItems)];

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Beranda", href: "/" },
          { label: "Berita", href: "/berita" },
          ...(primaryCategory
            ? [
                {
                  label: primaryCategory.name,
                  href: `/berita/kategori/${primaryCategory.slug}`,
                },
              ]
            : []),
          { label: post.title },
        ]}
      />

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
          {post.categories.map((category) => (
            <Link
              key={category.id}
              href={`/berita/kategori/${encodeURIComponent(category.slug)}`}
              className="rounded-sm bg-emerald-50 px-2.5 py-1 font-medium text-emerald-800 transition-colors hover:bg-emerald-100"
            >
              {category.name}
            </Link>
          ))}
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden>·</span>
          <span>{readingTime(post.contentHtml)}</span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl">
          {post.title}
        </h1>

        <p className="mt-3 text-sm text-stone-600">
          Oleh{" "}
          {post.author ? (
            <Link
              href={post.author.link}
              className="font-medium text-stone-800 underline-offset-2 transition-colors hover:text-emerald-700 hover:underline"
            >
              {post.author.name}
            </Link>
          ) : (
            <span className="font-medium text-stone-800">{siteConfig.name}</span>
          )}
        </p>
      </header>

      {post.image ? (
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-sm bg-stone-100">
          <Image
            src={post.image.url}
            alt={post.image.alt}
            fill
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}

      <div className="mt-10">
        <WpContent html={post.contentHtml} />
      </div>

      <AdBanner
        slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTIKEL}
        className="mt-10"
        minHeightClass="min-h-[120px]"
      />

      <div className="mt-12 space-y-5 border-t border-stone-200 pt-6">
        {post.tags.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
              Tagar
            </span>
            {post.tags.map((tag) => (
              <Link
                key={tag.id}
                href={`/berita/tag/${encodeURIComponent(tag.slug)}`}
                className="rounded-sm border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-600 transition-colors hover:border-emerald-300 hover:text-emerald-800"
              >
                #{tag.name}
              </Link>
            ))}
          </div>
        ) : null}

        <ShareButtons url={canonicalUrl} title={post.title} />

        <div>
          <Link
            href="/berita"
            className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
          >
            ← Kembali ke daftar berita
          </Link>
        </div>
      </div>

      {post.author ? (
        <AuthorCard author={post.author} className="mt-10" />
      ) : null}

      <RelatedPosts
        currentId={post.id}
        categorySlug={primaryCategory?.slug}
        tags={post.tags}
      />
      <PostComments postId={post.id} commentsOpen={post.commentsOpen} />
    </article>
  );
}
