import Image from "next/image";
import type { WpAuthor } from "@/lib/wp";

interface AuthorAvatarProps {
  author: WpAuthor;
  size?: number;
  className?: string;
}

/** Avatar penulis (Gravatar WordPress) dengan fallback inisial. */
export function AuthorAvatar({
  author,
  size = 64,
  className = "",
}: AuthorAvatarProps) {
  const initials =
    author.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "P";

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-100 text-emerald-800 ${className}`}
      style={{ width: size, height: size }}
    >
      {author.avatarUrl ? (
        <Image
          src={author.avatarUrl}
          alt={`Foto ${author.name}`}
          width={size}
          height={size}
          sizes={`${size}px`}
          className="h-full w-full object-cover"
        />
      ) : (
        <span
          aria-hidden
          className="font-semibold leading-none"
          style={{ fontSize: Math.max(12, Math.round(size * 0.32)) }}
        >
          {initials}
        </span>
      )}
    </span>
  );
}
