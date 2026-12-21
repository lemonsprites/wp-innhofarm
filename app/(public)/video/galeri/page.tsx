import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/motion/reveal";
import { collectionPageJsonLd, serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { getVideoList } from "@/lib/wp";
import { buildArchiveMetadata } from "@/lib/wp/seo";
import { VideoArchive } from "../_components/video-archive";

const DESCRIPTION =
  "Kumpulan video pendek (Reels & Story) kegiatan, program, dan momen Yayasan Mitra Innhofarm Nusantara.";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Galeri Video",
  description: DESCRIPTION,
  path: "/video/galeri",
});

export default async function VideoGalleryPage() {
  const result = await getVideoList({ page: 1 });

  const jsonLd = collectionPageJsonLd({
    name: `Galeri Video — ${siteConfig.name}`,
    description: DESCRIPTION,
    path: "/video/galeri",
    items: result.items.map((video) => ({
      name: video.title,
      path: video.link,
    })),
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Video", path: "/video" },
      { name: "Galeri Video", path: "/video/galeri" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Video", href: "/video" },
          { label: "Galeri Video" },
        ]}
        eyebrow="Video"
        title="Galeri Video"
        description="Kumpulan video kegiatan, program, dan momen Yayasan Mitra Innhofarm Nusantara dalam tampilan grid."
        imageSrc="/images/kegiatan-pameran.jpg"
      >
        <div className="mt-6 flex justify-center">
          <Link
            href="/video"
            className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-2.5 text-sm font-semibold text-stone-900 shadow-sm transition-colors hover:bg-[#fccb88] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Tonton Mode Reels <span aria-hidden>▶</span>
          </Link>
        </div>
      </PageHeader>

      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <VideoArchive result={result} page={1} basePath="/video/galeri" />
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
        <Reveal>
          <CtaBanner
            title="Punya momen kegiatan yang layak dibagikan?"
            description="Kirim dokumentasi video kegiatan Anda kepada sekretariat untuk ditampilkan di kanal resmi yayasan."
            primary={{ href: "/kontak", label: "Hubungi Kami" }}
            secondary={{ href: "/dokumentasi", label: "Lihat Dokumentasi" }}
            imageSrc="/images/kegiatan-tim.jpg"
          />
        </Reveal>
      </section>
    </>
  );
}
