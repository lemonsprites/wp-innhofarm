import { DokumentasiCard } from "@/components/dokumentasi-card";
import { Reveal } from "@/components/motion/reveal";
import type { WpDokumentasi } from "@/lib/wp";

interface DokumentasiGridProps {
  items: WpDokumentasi[];
  priorityCount?: number;
}

export function DokumentasiGrid({
  items,
  priorityCount = 0,
}: DokumentasiGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <Reveal
          key={item.id}
          delay={Math.min(index, 5) * 0.05}
          className="h-full"
        >
          <DokumentasiCard item={item} priority={index < priorityCount} />
        </Reveal>
      ))}
    </div>
  );
}
