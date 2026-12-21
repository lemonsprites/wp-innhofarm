import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { ReelsFeed } from "@/components/reels-feed";
import { shuffleItems, toReelsVideo } from "@/lib/video";
import { getAllVideos } from "@/lib/wp";
import { buildArchiveMetadata } from "@/lib/wp/seo";

const DESCRIPTION =
  "Tonton Reels & Story kegiatan Yayasan Mitra Innhofarm Nusantara secara acak dengan scroll vertikal tanpa batas.";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Reels & Story",
  description: DESCRIPTION,
  path: "/video",
});

function ReelsLoading() {
  return (
    <div className="flex h-[calc(100dvh-72px)] w-full items-center justify-center bg-emerald-950 sm:h-[calc(100dvh-108px)]">
      <p className="text-sm font-medium text-emerald-100/80">
        Memuat Reels &amp; Story…
      </p>
    </div>
  );
}

function ReelsEmpty() {
  return (
    <div className="mx-auto flex min-h-[calc(100dvh-72px)] w-full max-w-3xl flex-col items-center justify-center px-4 py-16 text-center sm:min-h-[calc(100dvh-108px)] sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
        Reels &amp; Story
      </p>
      <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        Mode Reels belum tersedia
      </h1>
      <p className="mt-3 max-w-xl text-pretty text-sm leading-6 text-emerald-50/85 sm:text-base">
        Tambahkan video kegiatan melalui WordPress (menu Video) untuk mulai
        menonton feed Reels &amp; Story di sini.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/video/galeri"
          className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-2.5 text-sm font-semibold text-stone-900 shadow-sm transition-colors hover:bg-[#fccb88] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Buka Galeri Video
        </Link>
        <Link
          href="/kontak"
          className="inline-flex items-center gap-2 rounded-sm border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          Hubungi Kami
        </Link>
      </div>
    </div>
  );
}

/**
 * Dimuat dinamis per request agar urutan video diacak ulang setiap kali
 * halaman /video diakses (data video tetap berasal dari cache "video").
 */
async function RandomReels() {
  await connection();
  const videos = await getAllVideos();
  const feedVideos = shuffleItems(videos.map(toReelsVideo));

  if (feedVideos.length === 0) {
    return <ReelsEmpty />;
  }

  return <ReelsFeed videos={feedVideos} />;
}

export default function VideoPage() {
  return (
    <section aria-label="Mode Reels & Story" className="bg-emerald-950">
      <Suspense fallback={<ReelsLoading />}>
        <RandomReels />
      </Suspense>
    </section>
  );
}
