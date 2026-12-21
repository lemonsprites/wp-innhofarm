import { siteConfig } from "./site";
import type { WpAuthor } from "./wp/types";

/** Bio penulis: pakai Biographical Info WordPress, atau fallback netral. */
export function getAuthorBio(author: WpAuthor): string {
  return (
    author.description ||
    `Penulis di ${siteConfig.name}. Menyajikan kabar kegiatan, program, dan perkembangan yayasan.`
  );
}
