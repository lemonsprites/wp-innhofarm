import type { Metadata } from "next";
import { AgendaCard } from "@/components/agenda-card";
import { CtaBanner } from "@/components/cta-banner";
import { EmptyState } from "@/components/empty-state";
import { Reveal } from "@/components/motion/reveal";
import { PublicPageHero } from "@/components/public-page-hero";
import { SectionHeading } from "@/components/section-heading";
import { collectionPageJsonLd, serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site";
import { getAgendaList } from "@/lib/wp";
import { buildArchiveMetadata } from "@/lib/wp/seo";

const DESCRIPTION =
  "Agenda kegiatan, pelatihan, dan acara Yayasan Mitra Innhofarm Nusantara — jadwal mendatang serta arsip agenda sebelumnya.";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Agenda",
  description: DESCRIPTION,
  path: "/agenda",
});

export default async function AgendaPage() {
  const [upcoming, past] = await Promise.all([
    getAgendaList({ status: "upcoming" }),
    getAgendaList({ status: "past" }),
  ]);
  const all = [...upcoming, ...past];

  const jsonLd = collectionPageJsonLd({
    name: `Agenda — ${siteConfig.name}`,
    description: DESCRIPTION,
    path: "/agenda",
    items: all.map((item) => ({ name: item.title, path: item.link })),
    crumbs: [
      { name: "Beranda", path: "/" },
      { name: "Agenda", path: "/agenda" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <PublicPageHero
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Agenda" }]}
        eyebrow="Agenda"
        title="Agenda Kegiatan"
        description="Jadwal kegiatan, pelatihan, dan pertemuan Yayasan Mitra Innhofarm Nusantara bersama masyarakat dan mitra."
        imageSrc="/images/kegiatan-tim.jpg"
      />

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Jadwal Terdekat"
            title="Agenda mendatang"
            description="Kegiatan yang sedang berlangsung dan akan datang. Detail kegiatan dapat dibuka pada kartu agenda."
          />
        </Reveal>

        {upcoming.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              title="Belum ada agenda mendatang"
              description="Agenda kegiatan terbaru akan diumumkan melalui halaman ini."
              actionHref="/kontak"
              actionLabel="Hubungi Sekretariat"
            />
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((agenda, index) => (
              <Reveal
                key={agenda.id}
                delay={index * 0.05}
                className="h-full"
              >
                <AgendaCard agenda={agenda} priority={index < 3} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {past.length > 0 ? (
        <section className="border-y border-stone-200 bg-white">
          <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Arsip"
                title="Agenda sebelumnya"
                description="Dokumentasi jadwal kegiatan yang sudah selesai dilaksanakan."
              />
            </Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {past.map((agenda, index) => (
                <Reveal
                  key={agenda.id}
                  delay={index * 0.05}
                  className="h-full"
                >
                  <AgendaCard agenda={agenda} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <Reveal>
          <CtaBanner
            title="Ingin mengikuti atau berkolaborasi dalam agenda kami?"
            description="Hubungi sekretariat untuk informasi pendaftaran, undangan, atau kerja sama kegiatan."
            primary={{ href: "/kontak", label: "Hubungi Kami" }}
            secondary={{ href: "/program", label: "Lihat Program" }}
            imageSrc="/images/kegiatan-produk.jpg"
          />
        </Reveal>
      </section>
    </>
  );
}
