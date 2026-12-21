const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  hellip: "…",
  ndash: "–",
  mdash: "—",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  laquo: "«",
  raquo: "»",
  copy: "©",
  reg: "®",
  trade: "™",
  middot: "·",
  bull: "•",
};

/** Decode entitas HTML (numerik & nama umum) dari field `rendered` WordPress. */
export function decodeHtmlEntities(input: string): string {
  return input.replace(
    /&(#x?[0-9a-f]+|[a-z][a-z0-9]+);/gi,
    (match, entity: string) => {
      if (entity.startsWith("#")) {
        const isHex = entity[1]?.toLowerCase() === "x";
        const code = Number.parseInt(entity.slice(isHex ? 2 : 1), isHex ? 16 : 10);
        if (Number.isFinite(code) && code >= 0 && code <= 0x10ffff) {
          try {
            return String.fromCodePoint(code);
          } catch {
            return match;
          }
        }
        return match;
      }
      return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
    },
  );
}

/** Ubah HTML menjadi teks polos satu baris (untuk judul, excerpt, deskripsi SEO). */
export function stripHtml(input: string): string {
  if (!input) return "";
  return decodeHtmlEntities(input.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Ubah tautan internal WordPress menjadi path relatif agar tidak keluar dari situs Next.js.
 * Contoh: href="https://cms.innhofarm.org/about/" -> href="/about/".
 * Atribut `src` (media) sengaja tidak diubah.
 */
export function rewriteInternalLinks(html: string, baseUrl: string): string {
  if (!html) return "";
  let host: string;
  try {
    host = new URL(baseUrl).host;
  } catch {
    return html;
  }
  const escapedHost = host.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `href=(["'])https?://${escapedHost}(/[^"']*)?\\1`,
    "gi",
  );
  return html.replace(pattern, (_match, quote: string, path: string | undefined) => {
    const target = path && path.length > 0 ? path : "/";
    return `href=${quote}${target}${quote}`;
  });
}
