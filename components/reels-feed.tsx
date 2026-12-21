"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import { formatDate } from "@/lib/format";
import {
  getVideoProvider,
  getVideoThumbnail,
  getYouTubeId,
  type ReelsVideo,
} from "@/lib/video";

interface ReelsFeedProps {
  videos: ReelsVideo[];
}

interface FeedSlide {
  key: string;
  video: ReelsVideo;
  cycle: number;
}

function buildCycle(videos: ReelsVideo[], cycle: number): FeedSlide[] {
  return videos.map((video, index) => ({
    key: `${video.id}-${cycle}-${index}`,
    video,
    cycle,
  }));
}

function getInitialCycleCount(videoCount: number): number {
  if (videoCount <= 0) return 0;
  return Math.max(1, Math.min(4, Math.ceil(4 / videoCount)));
}

function buildInitialSlides(videos: ReelsVideo[]): FeedSlide[] {
  const cycles = getInitialCycleCount(videos.length);
  const slides: FeedSlide[] = [];
  for (let cycle = 0; cycle < cycles; cycle += 1) {
    slides.push(...buildCycle(videos, cycle));
  }
  return slides;
}

/* -------------------------------------------------------------------------- */
/* Player video file (MP4/WebM)                                               */
/* -------------------------------------------------------------------------- */

function FileReelMedia({
  video,
  active,
  muted,
  paused,
}: {
  video: ReelsVideo;
  active: boolean;
  muted: boolean;
  paused: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    element.muted = muted;
    if (active && !paused) {
      const promise = element.play();
      if (promise) void promise.catch(() => {});
    } else {
      element.pause();
    }
  }, [active, muted, paused]);

  if (!video.videoUrl) return null;

  return (
    <video
      ref={videoRef}
      src={video.videoUrl}
      loop
      playsInline
      muted={muted}
      preload="auto"
      controls={false}
      controlsList="nodownload noremoteplayback"
      disablePictureInPicture
      onContextMenu={(event) => event.preventDefault()}
      className={`absolute inset-0 z-[1] h-full w-full bg-black ${
        video.aspect === "landscape" ? "object-contain" : "object-cover"
      }`}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Player YouTube / YouTube Shorts (IFrame API agar play/pause/mute sinkron)  */
/* -------------------------------------------------------------------------- */

interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  mute(): void;
  unMute(): void;
  destroy(): void;
}

interface YTPlayerEvent {
  target: YTPlayer;
}

interface YTPlayerOptions {
  videoId: string;
  playerVars?: Record<string, string | number>;
  events?: {
    onReady?: (event: YTPlayerEvent) => void;
    onError?: () => void;
  };
}

interface YTNamespace {
  Player: new (element: HTMLElement, options: YTPlayerOptions) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeApi(): Promise<YTNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Browser tidak tersedia"));
  }
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      "script[data-innhofarm-yt-api]",
    );
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (window.YT) resolve(window.YT);
    };

    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.dataset.innhofarmYtApi = "true";
      script.onerror = () =>
        reject(new Error("Gagal memuat YouTube IFrame API"));
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

function YouTubeReelMedia({
  video,
  active,
  muted,
  paused,
}: {
  video: ReelsVideo;
  active: boolean;
  muted: boolean;
  paused: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const mutedRef = useRef(muted);
  const pausedRef = useRef(paused);
  const [failed, setFailed] = useState(false);

  const videoId = getYouTubeId(video.videoUrl);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (!active || !videoId) return;
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    host.innerHTML = "";
    const mount = document.createElement("div");
    host.appendChild(mount);

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return;
        const player = new YT.Player(mount, {
          videoId,
          playerVars: {
            autoplay: 1,
            mute: 1,
            controls: 0,
            loop: 1,
            playlist: videoId,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            iv_load_policy: 3,
          },
          events: {
            onReady: (event) => {
              playerRef.current = event.target;
              if (mutedRef.current) event.target.mute();
              else event.target.unMute();
              if (pausedRef.current) event.target.pauseVideo();
              else event.target.playVideo();
            },
            onError: () => {
              if (!cancelled) setFailed(true);
            },
          },
        });
        playerRef.current = player;
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      try {
        playerRef.current?.destroy();
      } catch {
        // player belum siap
      }
      playerRef.current = null;
      host.innerHTML = "";
    };
  }, [active, videoId]);

  useEffect(() => {
    if (!active) return;
    const player = playerRef.current;
    if (!player) return;
    if (muted) player.mute();
    else player.unMute();
    if (paused) player.pauseVideo();
    else player.playVideo();
  }, [active, muted, paused]);

  if (!videoId || failed) {
    return (
      <div className="absolute inset-0 z-30 flex items-center justify-center bg-emerald-950/85 p-6 text-center">
        {video.videoUrl ? (
          <a
            href={video.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm bg-gold px-4 py-2 text-sm font-semibold text-stone-900 shadow-sm transition-colors hover:bg-[#fccb88] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Buka video di YouTube <span aria-hidden>↗</span>
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      className="absolute inset-0 z-[1] h-full w-full overflow-hidden [&_iframe]:absolute [&_iframe]:inset-0 [&_iframe]:h-full [&_iframe]:w-full"
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Ikon kontrol                                                               */
/* -------------------------------------------------------------------------- */

function PlayIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function PauseIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
    </svg>
  );
}

function MutedIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="m16 9 5 6M21 9l-5 6" />
    </svg>
  );
}

function VolumeIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Slide                                                                      */
/* -------------------------------------------------------------------------- */

function ReelSlide({
  slide,
  index,
  active,
  muted,
  paused,
  onToggleMuted,
  onTogglePaused,
}: {
  slide: FeedSlide;
  index: number;
  active: boolean;
  muted: boolean;
  paused: boolean;
  onToggleMuted: () => void;
  onTogglePaused: () => void;
}) {
  const video = slide.video;
  const provider = getVideoProvider(video.videoUrl);
  const thumbnail = getVideoThumbnail(video);
  const isLandscape = video.aspect === "landscape";
  const hasPlayableMedia = provider === "youtube" || provider === "file";

  return (
    <section
      data-index={index}
      aria-label={`${video.title} (video ${index + 1})`}
      className="relative flex h-full w-full snap-start items-center justify-center overflow-hidden bg-emerald-950"
    >
      <div className="relative flex h-full w-full flex-col bg-black sm:aspect-[9/16] sm:h-full sm:w-auto sm:max-w-full">
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt={video.image?.alt ?? video.title}
            fill
            priority={index === 0}
            sizes="(min-width: 640px) 450px, 100vw"
            className={isLandscape ? "object-contain" : "object-cover"}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 to-emerald-950" />
        )}

        {active && provider === "file" && video.videoUrl ? (
          <FileReelMedia
            video={video}
            active={active}
            muted={muted}
            paused={paused}
          />
        ) : null}

        {active && provider === "youtube" && video.videoUrl ? (
          <YouTubeReelMedia
            video={video}
            active={active}
            muted={muted}
            paused={paused}
          />
        ) : null}

        {active && provider === "other" && video.videoUrl ? (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-emerald-950/50">
            <a
              href={video.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm bg-gold px-4 py-2 text-sm font-semibold text-stone-900 shadow-sm transition-colors hover:bg-[#fccb88] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Buka video <span aria-hidden>↗</span>
            </a>
          </div>
        ) : null}

        {/* Area klik untuk play/pause (di bawah info & tombol aksi) */}
        {active && hasPlayableMedia ? (
          <button
            type="button"
            onClick={onTogglePaused}
            aria-label={
              paused
                ? `Putar video: ${video.title}`
                : `Jeda video: ${video.title}`
            }
            className="absolute inset-0 z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
          />
        ) : null}

        {active && hasPlayableMedia && paused ? (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gold/95 text-stone-900 shadow-lg">
              <PlayIcon className="ml-1 h-8 w-8" />
            </span>
          </div>
        ) : null}

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/2 bg-gradient-to-t from-emerald-950/95 via-emerald-950/50 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 p-4 pb-5 sm:p-5">
          <div className="min-w-0 flex-1 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
              Reels &amp; Story
            </p>
            <h2 className="mt-1.5 text-lg font-semibold leading-snug tracking-tight sm:text-xl">
              <Link
                href={video.link}
                className="hover:underline focus:outline-none focus-visible:underline"
              >
                {video.title}
              </Link>
            </h2>
            {video.excerpt ? (
              <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-emerald-50/85">
                {video.excerpt}
              </p>
            ) : null}
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-emerald-100/70">
              <time dateTime={video.date}>{formatDate(video.date)}</time>
              {video.duration ? (
                <>
                  <span aria-hidden>·</span>
                  <span>{video.duration}</span>
                </>
              ) : null}
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-center gap-2">
            <FeedActionButton
              label={muted ? "Aktifkan suara" : "Bisukan suara"}
              onClick={onToggleMuted}
            >
              {muted ? <MutedIcon /> : <VolumeIcon />}
            </FeedActionButton>
            <FeedActionButton
              label={paused ? "Putar video" : "Jeda video"}
              onClick={onTogglePaused}
              className="hidden sm:inline-flex"
            >
              {paused ? (
                <PlayIcon className="h-5 w-5" />
              ) : (
                <PauseIcon className="h-5 w-5" />
              )}
            </FeedActionButton>
            <Link
              href={video.link}
              aria-label={`Lihat detail ${video.title}`}
              title="Lihat detail"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-950/70 text-white transition-colors hover:bg-emerald-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}

function FeedActionButton({
  label,
  onClick,
  children,
  className = "",
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-950/70 text-white transition-colors hover:bg-emerald-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${className}`}
    >
      {children}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Feed utama                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Feed Reels/Story vertikal ala TikTok:
 * - scroll-snap satu video per layar
 * - video aktif otomatis diputar (muted), tetangga hanya memuat poster
 * - scroll mendekati akhir menambah siklus video berikutnya (tanpa batas)
 */
export function ReelsFeed({ videos }: ReelsFeedProps) {
  const reduceMotion = useReducedMotion();
  const [slides, setSlides] = useState<FeedSlide[]>(() =>
    buildInitialSlides(videos),
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(Boolean(reduceMotion));

  const containerRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const appendingRef = useRef(false);
  const nextCycleRef = useRef(getInitialCycleCount(videos.length));

  useEffect(() => {
    document.documentElement.classList.add("reels-mode");
    document.body.classList.add("reels-mode");
    return () => {
      document.documentElement.classList.remove("reels-mode");
      document.body.classList.remove("reels-mode");
    };
  }, []);

  const handleScroll = useCallback(() => {
    const element = containerRef.current;
    if (!element || element.clientHeight === 0) return;

    const nextIndex = Math.max(
      0,
      Math.min(
        slides.length - 1,
        Math.round(element.scrollTop / element.clientHeight),
      ),
    );

    if (nextIndex !== activeIndexRef.current) {
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
      setPaused(Boolean(reduceMotion));
    }

    const nearEnd =
      element.scrollTop + element.clientHeight >=
      element.scrollHeight - element.clientHeight * 1.5;

    if (nearEnd && !appendingRef.current) {
      appendingRef.current = true;
      const startCycle = nextCycleRef.current;
      nextCycleRef.current += 2;
      setSlides((previous) => [
        ...previous,
        ...buildCycle(videos, startCycle),
        ...buildCycle(videos, startCycle + 1),
      ]);
      window.requestAnimationFrame(() => {
        appendingRef.current = false;
      });
    }
  }, [reduceMotion, slides.length, videos]);

  return (
    <div className="relative bg-emerald-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-3 p-4">
        <Link
          href="/video/galeri"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-sm bg-emerald-950/85 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-emerald-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          Galeri Video
        </Link>
        <span className="rounded-sm bg-emerald-950/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
          Reels &amp; Story
        </span>
      </div>

      <div
        ref={containerRef}
        onScroll={handleScroll}
        tabIndex={0}
        aria-label="Feed Reels & Story — scroll untuk video berikutnya"
        className="scrollbar-hidden h-[calc(100dvh-72px)] snap-y snap-mandatory overflow-y-auto overscroll-y-contain bg-emerald-950 focus:outline-none sm:h-[calc(100dvh-108px)]"
      >
        {slides.map((slide, index) => (
          <ReelSlide
            key={slide.key}
            slide={slide}
            index={index}
            active={index === activeIndex}
            muted={muted}
            paused={paused}
            onToggleMuted={() => setMuted((value) => !value)}
            onTogglePaused={() => setPaused((value) => !value)}
          />
        ))}
      </div>
    </div>
  );
}
