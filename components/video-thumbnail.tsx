"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { getVideoProvider, getVideoThumbnail } from "@/lib/video";
import type { WpVideo } from "@/lib/wp";

type VideoThumbnailVideo = Pick<WpVideo, "image" | "videoUrl" | "title">;

interface VideoThumbnailProps {
  video: VideoThumbnailVideo;
  alt?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/**
 * Ambil frame pertama file video lokal (MP4/WebM) di browser sebagai cover
 * otomatis saat WordPress tidak mengisi featured image. Video hanya di-seek
 * ke ~0.1 detik dengan preload metadata, tanpa diputar.
 */
function AutoVideoFrame({ src, className }: { src: string; className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;

    const seekToFirstFrame = () => {
      if (!Number.isFinite(element.duration) || element.duration <= 0) return;
      const target = Math.min(0.1, element.duration / 2);
      try {
        element.currentTime = target;
      } catch {
        // Metadata belum siap — biarkan browser menampilkan frame awal.
      }
    };

    if (element.readyState >= HTMLMediaElement.HAVE_METADATA) {
      seekToFirstFrame();
      return;
    }

    element.addEventListener("loadedmetadata", seekToFirstFrame, { once: true });
    return () => element.removeEventListener("loadedmetadata", seekToFirstFrame);
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      playsInline
      preload="metadata"
      controls={false}
      controlsList="nodownload noremoteplayback"
      tabIndex={-1}
      aria-hidden="true"
      disablePictureInPicture
      onContextMenu={(event) => event.preventDefault()}
      onLoadedMetadata={(event) => {
        const element = event.currentTarget;
        if (!Number.isFinite(element.duration) || element.duration <= 0) return;
        try {
          element.currentTime = Math.min(0.1, element.duration / 2);
        } catch {
          // abaikan bila browser menolak seek sebelum data siap
        }
      }}
      className={`pointer-events-none absolute inset-0 h-full w-full bg-emerald-950 object-cover ${className ?? ""}`}
    />
  );
}

/** Cover video: gambar statis (featured/YouTube) atau frame otomatis file video. */
export function VideoThumbnail({
  video,
  alt,
  priority = false,
  sizes = "100vw",
  className = "",
}: VideoThumbnailProps) {
  const thumbnail = getVideoThumbnail(video);
  if (thumbnail) {
    return (
      <Image
        src={thumbnail}
        alt={alt ?? video.image?.alt ?? video.title}
        fill
        priority={priority}
        sizes={sizes}
        className={className}
      />
    );
  }

  if (getVideoProvider(video.videoUrl) === "file" && video.videoUrl) {
    return <AutoVideoFrame src={video.videoUrl} className={className} />;
  }

  return null;
}
