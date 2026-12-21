import { createElement } from "react";
import Image from "next/image";
import Link from "next/link";
import parse, {
  domToReact,
  Element,
  type DOMNode,
  type HTMLReactParserOptions,
} from "html-react-parser";

function toPositiveInt(value: string | undefined): number | null {
  if (!value) return null;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function withImageClasses(existing: string | undefined): string {
  const base = "h-auto max-w-full rounded-sm";
  return existing ? `${existing} ${base}` : base;
}

/**
 * Render HTML konten WordPress (sudah disanitasi di lib/wp/mappers.ts).
 * - <img> dari WordPress dioptimasi lewat next/image bila punya dimensi;
 * - tautan internal memakai next/link (tidak reload penuh);
 * - tautan eksternal diberi target="_blank" + rel aman.
 */
export function WpContent({
  html,
  className = "",
}: {
  html: string;
  className?: string;
}) {
  const options: HTMLReactParserOptions = {
    replace(domNode: DOMNode) {
      if (!(domNode instanceof Element)) return undefined;

      if (domNode.name === "img") {
        const {
          src,
          alt = "",
          width,
          height,
          class: classNameAttr,
          sizes,
        } = domNode.attribs;
        if (!src) return null;

        const parsedWidth = toPositiveInt(width);
        const parsedHeight = toPositiveInt(height);
        if (parsedWidth && parsedHeight) {
          return (
            <Image
              src={src}
              alt={alt}
              width={parsedWidth}
              height={parsedHeight}
              sizes={sizes ?? "(min-width: 1024px) 768px, 100vw"}
              draggable={false}
              className={withImageClasses(classNameAttr)}
            />
          );
        }

        // Tanpa dimensi: pakai <img> biasa lewat createElement agar tidak
        // memicu aturan lint no-img-element dan tidak terdistorsi.
        return createElement("img", {
          src,
          alt,
          loading: "lazy",
          decoding: "async",
          draggable: false,
          className: withImageClasses(classNameAttr),
        });
      }

      if (domNode.name === "video") {
        const {
          src,
          poster,
          class: classNameAttr,
          width,
          height,
          preload,
        } = domNode.attribs;
        const children = domToReact(domNode.children as DOMNode[], options);

        return (
          <video
            src={src}
            poster={poster}
            width={width}
            height={height}
            controls
            controlsList="nodownload noremoteplayback"
            disablePictureInPicture
            preload={preload ?? "metadata"}
            playsInline
            className={classNameAttr}
          >
            {children}
          </video>
        );
      }

      if (domNode.name === "a") {
        const { href, target, rel, class: classNameAttr } = domNode.attribs;
        if (!href) return undefined;

        const children = domToReact(domNode.children as DOMNode[], options);

        // Tautan internal situs -> next/link.
        if (href.startsWith("/") && !href.startsWith("//")) {
          return (
            <Link href={href} className={classNameAttr}>
              {children}
            </Link>
          );
        }

        // Anchor halaman atau mailto:/tel: -> biarkan di tab yang sama.
        if (href.startsWith("#") || /^(mailto:|tel:)/.test(href)) {
          return (
            <a href={href} className={classNameAttr}>
              {children}
            </a>
          );
        }

        return (
          <a
            href={href}
            target={target ?? "_blank"}
            rel={rel ?? "noopener noreferrer"}
            className={classNameAttr}
          >
            {children}
          </a>
        );
      }

      return undefined;
    },
  };

  return (
    <div className={`wp-content prose prose-stone max-w-none ${className}`.trim()}>
      {parse(html, options)}
    </div>
  );
}
