import "server-only";
import sanitizeHtml from "sanitize-html";

const ALLOWED_TAGS = Array.from(
  new Set([
    ...sanitizeHtml.defaults.allowedTags,
    "img",
    "picture",
    "source",
    "video",
    "audio",
    "iframe",
    "details",
    "summary",
  ]),
);

const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: ALLOWED_TAGS,
  allowedAttributes: {
    // class/style dipertahankan agar blok Gutenberg tetap tampil wajar.
    "*": ["class", "id", "title", "role", "style", "aria-*", "data-*"],
    a: ["href", "name", "target", "rel", "download"],
    img: ["src", "srcset", "sizes", "alt", "width", "height", "loading", "decoding"],
    iframe: [
      "src",
      "width",
      "height",
      "allow",
      "allowfullscreen",
      "loading",
      "title",
      "referrerpolicy",
    ],
    video: ["src", "controls", "width", "height", "poster", "preload", "playsinline"],
    audio: ["src", "controls", "preload"],
    source: ["src", "srcset", "type", "media", "sizes"],
    time: ["datetime"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: { img: ["http", "https"] },
  allowedIframeHostnames: [
    "www.youtube.com",
    "youtube.com",
    "www.youtube-nocookie.com",
    "player.vimeo.com",
  ],
  allowProtocolRelative: false,
  transformTags: {
    a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }),
  },
};

/**
 * Sanitasi HTML konten WordPress sebelum dirender:
 * - menghapus <script>, event handler (onclick dsb), dan URL berbahaya (javascript:);
 * - membatasi iframe hanya ke host embed populer;
 * - menambahkan rel="noopener noreferrer" pada semua tautan.
 *
 * Catatan Cache Components: sanitize-html memakai postcss yang memanggil
 * Math.random() (nanoid) saat memproses atribut style. Karena itu fungsi ini
 * dipanggil dari dalam mapper yang berjalan di scope `'use cache'` (lihat
 * lib/wp/queries/*), bukan langsung di komponen saat prerender.
 */
export function sanitizeWpHtml(html: string): string {
  if (!html) return "";
  return sanitizeHtml(html, SANITIZE_OPTIONS);
}
