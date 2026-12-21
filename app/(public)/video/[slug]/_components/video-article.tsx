import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ShareButtons } from "@/components/share-buttons";
import { VideoFrame } from "@/components/video-frame";
import { WpContent } from "@/components/wp-content";
import { formatDate } from "@/lib/format";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import {
  durationToIso,
  getVideoEmbedUrl,
  getVideoProvider,
  getVideoThumbnail,
} from "@/lib/video";
import { getVideoBySlug } from "@/lib/wp";

type Params = PageProps<"/video/[slug]">["params"];

export async function VideoArticle({ params }: { params: Params }) {
  const { slug } = await params;
  const video = await getVideoBySlug(slug);
  if (!video) notFound();

  const canonicalUrl = absoluteUrl(video.link);
  const provider = getVideoProvider(video.videoUrl);
  const embedUrl = getVideoEmbedUrl(video.videoUrl);
  const thumbnail =
    getVideoThumbnail(video) ?? absoluteUrl(siteConfig.ogImage.path);
  const duration = durationToIso(video.duration);
  const contentUrl =
    provider === "file" && video.videoUrl ? absoluteUrl(video.videoUrl) : null;

  const videoJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.excerpt || siteConfig.description,
    thumbnailUrl: [thumbnail],
    uploadDate: video.date,
    ...(duration ? { duration } : {}),
    ...(embedUrl ? { embedUrl } : {}),
    ...(contentUrl ? { contentUrl } : {}),
    ...(provider === "other" && video.videoUrl
      ? { sameAs: [absoluteUrl(video.videoUrl)] }
      : {}),
    url: canonicalUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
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
  };

  const jsonLd = [
    videoJsonLd,
    breadcrumbJsonLd([
      { name: "Beranda", path: "/" },
      { name: "Video", path: "/video" },
      { name: video.title, path: video.link },
    ]),
  ];

  const isLandscape = video.aspect === "landscape";

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Beranda", href: "/" },
          { label: "Video", href: "/video" },
          { label: video.title },
        ]}
      />

      <header className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
          Video · {isLandscape ? "Lanskap" : "Reels & Story"}
        </p>
        <h1 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl">
          {video.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-stone-500">
          <time dateTime={video.date}>{formatDate(video.date)}</time>
          {video.duration ? (
            <>
              <span aria-hidden>·</span>
              <span>{video.duration}</span>
            </>
          ) : null}
        </div>
      </header>

      <div
        className={`mt-8 ${isLandscape ? "mx-auto max-w-3xl" : "mx-auto max-w-sm"}`}
      >
        <VideoFrame
          video={video}
          priority
          sizes={
            isLandscape
              ? "(min-width: 768px) 768px, 100vw"
              : "(min-width: 640px) 384px, 100vw"
          }
        />
        <p className="mt-4 text-center">
          <Link
            href="/video"
            className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
          >
            Tonton dalam Mode Reels <span aria-hidden>↑</span>
          </Link>
        </p>
      </div>

      {video.excerpt ? (
        <p className="mt-8 text-pretty text-base leading-7 text-stone-600">
          {video.excerpt}
        </p>
      ) : null}

      <div className="mt-8">
        <WpContent html={video.contentHtml} />
      </div>

      <div className="mt-12 space-y-5 border-t border-stone-200 pt-6">
        <ShareButtons url={canonicalUrl} title={video.title} />
        <div>
          <Link
            href="/video"
            className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
          >
            ← Kembali ke daftar video
          </Link>
        </div>
      </div>
    </article>
  );
}
