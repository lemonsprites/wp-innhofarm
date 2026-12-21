"use client";

import { useState } from "react";
import { VideoThumbnail } from "@/components/video-thumbnail";
import {
  getVideoEmbedUrl,
  getVideoProvider,
  hasVideoThumbnail,
} from "@/lib/video";
import type { WpVideo } from "@/lib/wp";

interface VideoFrameProps {
  video: WpVideo;
  /** Paksa rasio frame; default mengikuti format video (vertikal 9:16). */
  aspect?: "vertical" | "landscape";
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/**
 * Frame video Reels/Story: menampilkan cover + tombol play lebih dulu, lalu
 * memuat iframe YouTube atau elemen <video> setelah diklik (hemat bandwidth).
 */
export function VideoFrame({
  video,
  aspect,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className = "",
}: VideoFrameProps) {
  const [playing, setPlaying] = useState(false);

  const provider = getVideoProvider(video.videoUrl);
  const showThumbnail = hasVideoThumbnail(video);
  const embedUrl = getVideoEmbedUrl(video.videoUrl);
  const frameAspect =
    aspect ?? (video.aspect === "landscape" ? "landscape" : "vertical");
  const aspectClass =
    frameAspect === "landscape" ? "aspect-video" : "aspect-[9/16]";

  return (
    <div
      className={`relative overflow-hidden rounded-sm bg-emerald-950 ${aspectClass} ${className}`}
    >
      {playing && provider === "youtube" && embedUrl ? (
        <>
          <iframe
            src={embedUrl}
            title={video.title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          <button
            type="button"
            onClick={() => setPlaying(false)}
            aria-label="Tutup video"
            title="Tutup video"
            className="absolute right-2 top-2 z-10 inline-flex h-8 w-8 items-center justify-center rounded-sm bg-emerald-950/80 text-lg leading-none text-white transition-colors hover:bg-emerald-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            ×
          </button>
        </>
      ) : playing && provider === "file" && video.videoUrl ? (
        <>
          <video
            src={video.videoUrl}
            controls
            autoPlay
            playsInline
            controlsList="nodownload noremoteplayback"
            disablePictureInPicture
            onContextMenu={(event) => event.preventDefault()}
            className="absolute inset-0 h-full w-full bg-black object-contain"
          />
          <button
            type="button"
            onClick={() => setPlaying(false)}
            aria-label="Tutup video"
            title="Tutup video"
            className="absolute right-2 top-2 z-10 inline-flex h-8 w-8 items-center justify-center rounded-sm bg-emerald-950/80 text-lg leading-none text-white transition-colors hover:bg-emerald-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            ×
          </button>
        </>
      ) : (
        <>
          {showThumbnail ? (
            <VideoThumbnail
              video={video}
              alt={video.image?.alt ?? video.title}
              priority={priority}
              sizes={sizes}
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-emerald-900 to-emerald-950">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-12 w-12 text-gold/80"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
              </svg>
            </div>
          )}

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-emerald-950/10 to-transparent"
          />

          {provider === "youtube" || provider === "file" ? (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Putar video: ${video.title}`}
              className="group absolute inset-0 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold text-stone-900 shadow-lg transition-transform duration-200 group-hover:scale-105">
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-0.5 h-6 w-6"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </button>
          ) : provider === "other" && video.videoUrl ? (
            <a
              href={video.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
            >
              <span className="rounded-sm bg-gold px-4 py-2 text-sm font-semibold text-stone-900 shadow-sm">
                Buka video <span aria-hidden>↗</span>
              </span>
            </a>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-emerald-950/50">
              <span className="rounded-sm bg-emerald-950/80 px-3 py-1.5 text-xs font-medium text-emerald-50">
                Video belum tersedia
              </span>
            </div>
          )}

          {video.duration ? (
            <span className="pointer-events-none absolute bottom-2 right-2 z-10 rounded-sm bg-emerald-950/80 px-2 py-0.5 text-[11px] font-medium text-white">
              {video.duration}
            </span>
          ) : null}
        </>
      )}
    </div>
  );
}
