import type { VideoAspect, WpVideo } from "./wp/types";

export type VideoProvider = "youtube" | "file" | "other";

/** Data ringkas untuk feed Reels (tanpa HTML konten). */
export interface ReelsVideo {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  videoUrl: string | null;
  duration: string | null;
  aspect: VideoAspect;
  date: string;
  link: string;
  image: { url: string; alt: string } | null;
}

export function shuffleItems<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const current = result[i];
    const target = result[j];
    if (current !== undefined && target !== undefined) {
      result[i] = target;
      result[j] = current;
    }
  }
  return result;
}

export function toReelsVideo(video: WpVideo): ReelsVideo {
  return {
    id: video.id,
    slug: video.slug,
    title: video.title,
    excerpt: video.excerpt,
    videoUrl: video.videoUrl,
    duration: video.duration,
    aspect: video.aspect,
    date: video.date,
    link: video.link,
    image: video.image
      ? { url: video.image.url, alt: video.image.alt }
      : null,
  };
}

/** Ekstrak ID video dari URL YouTube biasa, youtu.be, Shorts, live, atau embed. */
export function getYouTubeId(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();
    let candidate: string | null = null;

    if (host === "youtu.be") {
      candidate = parsed.pathname.split("/").filter(Boolean)[0] ?? null;
    } else if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "music.youtube.com"
    ) {
      const parts = parsed.pathname.split("/").filter(Boolean);
      if (parsed.pathname === "/watch") {
        candidate = parsed.searchParams.get("v");
      } else if (["shorts", "embed", "live", "v"].includes(parts[0] ?? "")) {
        candidate = parts[1] ?? null;
      } else if (parts[0] === "watch") {
        candidate = parsed.searchParams.get("v");
      }
    }

    if (candidate && /^[A-Za-z0-9_-]{6,64}$/.test(candidate)) return candidate;
  } catch {
    // URL tidak valid
  }
  return null;
}

export function getVideoProvider(
  url: string | null | undefined,
): VideoProvider | null {
  if (!url) return null;
  if (getYouTubeId(url)) return "youtube";
  if (/\.(mp4|webm|ogv|mov|m4v)(?:[?#]|$)/i.test(url)) return "file";
  return "other";
}

export function getVideoEmbedUrl(url: string | null | undefined): string | null {
  const id = getYouTubeId(url);
  if (!id) return null;
  return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
}

/** Cover video: featured image, atau thumbnail YouTube sebagai fallback. */
export function getVideoThumbnail(
  video: Pick<WpVideo, "image" | "videoUrl">,
): string | null {
  if (video.image?.url) return video.image.url;
  const id = getYouTubeId(video.videoUrl);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}

/**
 * Apakah video punya visual cover: featured image, thumbnail YouTube, atau
 * frame otomatis dari file video (MP4/WebM) yang di-host WordPress.
 */
export function hasVideoThumbnail(
  video: Pick<WpVideo, "image" | "videoUrl">,
): boolean {
  return Boolean(getVideoThumbnail(video)) || getVideoProvider(video.videoUrl) === "file";
}

/** Konversi durasi "mm:ss" / "hh:mm:ss" ke format ISO 8601 untuk JSON-LD. */
export function durationToIso(duration: string | null | undefined): string | null {
  if (!duration) return null;
  const match = duration.trim().match(/^(?:(\d{1,2}):)?(\d{1,2}):(\d{2})$/);
  if (!match) return null;

  const hours = match[1] ? Number.parseInt(match[1], 10) : 0;
  const minutes = Number.parseInt(match[2], 10);
  const seconds = Number.parseInt(match[3], 10);
  if (minutes > 59 || seconds > 59) return null;

  const parts = [
    hours ? `${hours}H` : "",
    minutes ? `${minutes}M` : "",
    seconds ? `${seconds}S` : "",
  ]
    .filter(Boolean)
    .join("");
  return parts ? `PT${parts}` : "PT0S";
}
