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
}

/** Banner ajakan bertindak ala template nature: foto + overlay gelap + tombol gold. */
export function CtaBanner({
  title,
  description,
  primary,
  secondary,
  imageSrc = "/images/kegiatan-tim.jpg",
}: CtaBannerProps) {
  return (
    <div className="relative isolate overflow-hidden rounded-sm bg-emerald-950 px-6 py-12 text-center text-white shadow-sm sm:px-10 sm:py-16">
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
        <span aria-hidden className="mb-5 h-1 w-14 bg-gold" />
        <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 text-pretty text-sm leading-6 text-emerald-50/90 sm:text-base">
          {description}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href={primary.href}
            className="rounded-sm bg-gold px-6 py-3 text-sm font-semibold text-stone-900 shadow-sm transition-colors hover:bg-[#fccb88]"
          >
            {primary.label}
          </Link>
          {secondary ? (
            <Link
              href={secondary.href}
              className="rounded-sm border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {secondary.label}
            </Link>
          ) : null}
        </div>
        <p className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-emerald-100/80">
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
