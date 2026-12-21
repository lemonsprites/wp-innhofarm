import Image from "next/image";
import Link from "next/link";
import { contactInfo } from "@/lib/content";

interface CtaLink {
  href: string;
  label: string;
}

interface CtaBannerProps {
  title: string;
  description: string;
  primary: CtaLink;
  secondary?: CtaLink;
  imageSrc?: string;
  /** Versi lebih ringkas untuk beranda. */
  compact?: boolean;
}

/** Banner ajakan bertindak ala template nature: foto + overlay gelap + tombol gold. */
export function CtaBanner({
  title,
  description,
  primary,
  secondary,
  imageSrc = "/images/kegiatan-tim.jpg",
  compact = false,
}: CtaBannerProps) {
  return (
    <div
      className={`relative isolate overflow-hidden rounded-sm bg-emerald-950 text-center text-white shadow-sm ${
        compact
          ? "px-6 py-8 sm:px-8 sm:py-10"
          : "px-6 py-12 sm:px-10 sm:py-16"
      }`}
    >
      <Image
        src={imageSrc}
        alt=""
        fill
        sizes="(min-width: 1152px) 1152px, 100vw"
        className="object-cover opacity-25"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-emerald-950/85 via-emerald-950/75 to-emerald-950/90"
      />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center">
        <span
          aria-hidden
          className={`h-1 w-14 bg-gold ${compact ? "mb-3" : "mb-5"}`}
        />
        <h2
          className={`text-balance font-semibold tracking-tight ${
            compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
          }`}
        >
          {title}
        </h2>
        <p
          className={`text-pretty leading-6 text-emerald-50/90 ${
            compact ? "mt-2 text-sm" : "mt-3 text-sm sm:text-base"
          }`}
        >
          {description}
        </p>
        <div
          className={`flex flex-wrap justify-center gap-3 ${
            compact ? "mt-5" : "mt-7"
          }`}
        >
          <Link
            href={primary.href}
            className={`rounded-sm bg-gold text-sm font-semibold text-stone-900 shadow-sm transition-colors hover:bg-[#fccb88] ${
              compact ? "px-5 py-2.5" : "px-6 py-3"
            }`}
          >
            {primary.label}
          </Link>
          {secondary ? (
            <Link
              href={secondary.href}
              className={`rounded-sm border border-white/40 text-sm font-semibold text-white transition-colors hover:bg-white/10 ${
                compact ? "px-5 py-2.5" : "px-6 py-3"
              }`}
            >
              {secondary.label}
            </Link>
          ) : null}
        </div>
        <p
          className={`flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-emerald-100/80 ${
            compact ? "mt-4" : "mt-6"
          }`}
        >
          <a href={contactInfo.phoneHref} className="hover:text-gold">
            {contactInfo.phoneDisplay}
          </a>
          <a href={contactInfo.emailHref} className="hover:text-gold">
            {contactInfo.email}
          </a>
        </p>
      </div>
    </div>
  );
}
