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
}

/** Banner ajakan bertindak (CTA) dengan latar hijau tua & info kontak. */
export function CtaBanner({
  title,
  description,
  primary,
  secondary,
}: CtaBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-sm bg-emerald-900 px-6 py-10 text-white shadow-sm sm:px-10 sm:py-12">
      <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-pretty text-sm leading-6 text-emerald-100 sm:text-base">
            {description}
          </p>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-emerald-200/90">
            <a href={contactInfo.phoneHref} className="hover:text-white">
              {contactInfo.phoneDisplay}
            </a>
            <a href={contactInfo.emailHref} className="hover:text-white">
              {contactInfo.email}
            </a>
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={primary.href}
            className="rounded-sm bg-white px-5 py-3 text-sm font-medium text-emerald-900 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-50"
          >
            {primary.label}
          </Link>
          {secondary ? (
            <Link
              href={secondary.href}
              className="rounded-sm border border-emerald-200/60 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
