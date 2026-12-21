import { HoverLift } from "@/components/motion/hover-lift";
import { pillars } from "@/lib/content";

const ICONS = [
  // Lestari — daun
  <svg
    key="lestari"
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    className="h-5 w-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 21v-7m0 0c0-3.5 2.5-6 7-6 0 3.5-2.5 6-7 6Zm0 0c0-3.5-2.5-6-7-6 0 3.5 2.5 6 7 6Z"
    />
  </svg>,
  // Mandiri — orang/komunitas
  <svg
    key="mandiri"
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    className="h-5 w-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1m13-7a3.5 3.5 0 0 0 0-7M21 19v-1a4 4 0 0 0-3-3.87M12.5 7.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
    />
  </svg>,
  // Berkelanjutan — siklus
  <svg
    key="berkelanjutan"
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    className="h-5 w-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 12a8 8 0 0 1 13.66-5.66L20 8m0-4v4h-4M20 12a8 8 0 0 1-13.66 5.66L4 16m0 4v-4h4"
    />
  </svg>,
];

/** Tiga pilar lembaga: Lestari, Mandiri, Berkelanjutan. */
export function PillarCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {pillars.map((pillar, index) => (
        <HoverLift key={pillar.title} className="h-full">
          <div className="flex h-full flex-col rounded-sm border border-emerald-100 bg-gradient-to-b from-emerald-50/80 to-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-emerald-700 text-white shadow-sm">
              {ICONS[index]}
            </span>
            <span className="mt-5 text-xs font-semibold tracking-wide text-emerald-700">
              0{index + 1}
            </span>
            <h3 className="mt-1.5 text-lg font-semibold text-stone-900">
              {pillar.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {pillar.description}
            </p>
          </div>
        </HoverLift>
      ))}
    </div>
  );
}
