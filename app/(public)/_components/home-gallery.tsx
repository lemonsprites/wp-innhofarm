import Image from "next/image";
import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { Reveal } from "@/components/motion/reveal";
import { getGalleryImages } from "@/lib/wp";

/** Preview 8 foto terbaru dari Media Library WordPress. */
export async function HomeGallery() {
  const { images } = await getGalleryImages({ perPage: 8 });

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Galeri
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            Potret kegiatan kami
          </h2>
        </div>
        <Link
          href="/galeri"
          className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
        >
          Buka galeri →
        </Link>
      </Reveal>

      <Reveal className="mt-8" delay={0.05}>
        {images.length === 0 ? (
          <EmptyState
            title="Galeri belum berisi foto"
            description="Unggah foto melalui Media Library WordPress agar tampil di galeri."
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {images.map((image) => (
              <Link
                key={image.id}
                href="/galeri"
                aria-label={`Buka galeri: ${image.caption || image.alt}`}
                className="group relative aspect-square overflow-hidden rounded-sm bg-stone-100"
              >
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                {image.caption ? (
                  <span className="absolute inset-x-3 bottom-3 line-clamp-2 translate-y-1 text-xs leading-4 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {image.caption}
                  </span>
                ) : null}
              </Link>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  );
}
