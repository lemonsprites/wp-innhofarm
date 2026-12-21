import Link from "next/link";
import { getAuthorBio } from "@/lib/authors";
import type { WpAuthor } from "@/lib/wp";
import { AuthorAvatar } from "./author-avatar";

interface AuthorCardProps {
  author: WpAuthor;
  className?: string;
}

/** Kotak profil penulis di bawah konten berita. */
export function AuthorCard({ author, className = "" }: AuthorCardProps) {
  return (
    <section
      aria-label={`Tentang penulis ${author.name}`}
      className={`rounded-sm border border-stone-200 border-t-2 border-t-gold bg-stone-50 p-6 shadow-sm ${className}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <AuthorAvatar author={author} size={64} className="border-4 border-white shadow-sm" />
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Penulis
          </p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-stone-900">
            <Link
              href={author.link}
              className="transition-colors hover:text-emerald-700"
            >
              {author.name}
            </Link>
          </h2>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            {getAuthorBio(author)}
          </p>
          <Link
            href={author.link}
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
          >
            Lihat profil penulis <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
