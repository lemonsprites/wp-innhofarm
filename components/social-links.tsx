import { socialMedia, type SocialPlatform } from "@/lib/content";
import { siteConfig } from "@/lib/site";

interface SocialLinksProps {
  /** "footer": pil di latar hijau gelap; "light": pil di latar terang. */
  variant?: "footer" | "light";
  showHandle?: boolean;
  className?: string;
}

function SocialIcon({
  platform,
  className = "h-4 w-4",
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  switch (platform) {
    case "instagram":
      return (
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className={className}
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className={className}
        >
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
        >
          <path d="M13.5 21v-7.5h2.6l.4-3.1h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H8v3.1h2.3V21h3.2Z" />
        </svg>
      );
  }
}

/** Tautan media sosial resmi yayasan (Instagram, YouTube, Facebook). */
export function SocialLinks({
  variant = "footer",
  showHandle = false,
  className = "",
}: SocialLinksProps) {
  const linkClass =
    variant === "footer"
      ? "inline-flex items-center gap-2 rounded-sm border border-emerald-800 bg-emerald-900/60 px-3 py-2 text-xs font-medium text-emerald-100 transition-colors hover:border-gold/60 hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
      : "inline-flex items-center gap-2 rounded-sm border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-emerald-300 hover:text-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400";

  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {socialMedia.map((item) => (
        <li key={item.platform}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.label} resmi ${siteConfig.shortName}: ${item.handle}`}
            title={`${item.label} — ${item.handle}`}
            className={linkClass}
          >
            <SocialIcon
              platform={item.platform}
              className={
                variant === "footer"
                  ? "h-4 w-4 shrink-0 text-gold"
                  : "h-4 w-4 shrink-0 text-emerald-700"
              }
            />
            <span>{item.label}</span>
            {showHandle ? (
              <span
                className={
                  variant === "footer"
                    ? "text-[11px] text-emerald-200/70"
                    : "text-xs text-stone-500"
                }
              >
                {item.handle}
              </span>
            ) : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
