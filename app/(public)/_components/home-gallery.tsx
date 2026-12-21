import Image from "next/image";
import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { getGalleryImages } from "@/lib/wp";

/** Strip 6 foto terbaru dari Media Library WordPress (ringkas). */
export async function HomeGallery() {
  const { images } = await getGalleryImages({ perPage: 6 });

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <SectionHeading
        compact
        eyebrow="Galeri"
        title="Potret kegiatan"
        description="Dokumentasi visual kegiatan dan program yayasan."
        action={
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/galeri"
              className="text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
            >
              Buka galeri →
            </Link>
            <Link
              href="/dokumentasi"
              className="text-sm font-medium text-stone-600 transition-colors hover:text-emerald-800"
            >
              Dokumentasi →
            </Link>
          </div>
        }
      />

      <Reveal className="mt-6" delay={0.05}>
        {images.length === 0 ? (
          <EmptyState
            title="Galeri belum berisi foto"
            description="Unggah foto melalui Media Library WordPress agar tampil di galeri."
          />
        ) : (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3">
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
                  sizes="(min-width: 640px) 16vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-emerald-950/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </Link>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  );
}
