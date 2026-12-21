import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/motion/reveal";

export function HomeCta() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8">
      <Reveal>
        <CtaBanner
          compact
          title="Mari berkolaborasi untuk pertanian berkelanjutan"
          description="Terbuka untuk kolaborasi dengan pemerintah, akademisi, pelaku usaha, komunitas, dan masyarakat."
          primary={{ href: "/kontak", label: "Hubungi Kami" }}
          secondary={{ href: "/kontribusi", label: "Fitur Kontribusi — Segera Hadir" }}
        />
      </Reveal>
    </section>
  );
}
