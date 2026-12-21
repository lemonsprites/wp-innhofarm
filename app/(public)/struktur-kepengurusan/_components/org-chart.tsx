import { Reveal } from "@/components/motion/reveal";
import { managementStructure, type ManagementRole } from "@/lib/content";

function RoleCard({
  item,
  featured = false,
}: {
  item: ManagementRole;
  featured?: boolean;
}) {
  return (
    <div
      className={
        featured
          ? "h-full rounded-sm bg-emerald-900 p-6 text-white shadow-sm"
          : "h-full rounded-sm border border-stone-200 bg-white p-5 shadow-sm"
      }
    >
      <h3
        className={
          featured
            ? "text-lg font-semibold tracking-tight text-white"
            : "text-base font-semibold tracking-tight text-stone-900"
        }
      >
        {item.role}
      </h3>
      {item.name ? (
        <p
          className={
            featured
              ? "mt-1 text-sm font-medium text-emerald-200"
              : "mt-1 text-sm font-medium text-emerald-700"
          }
        >
          {item.name}
        </p>
      ) : null}
      <p
        className={
          featured
            ? "mt-3 text-sm leading-6 text-emerald-100"
            : "mt-3 text-sm leading-6 text-stone-600"
        }
      >
        {item.description}
      </p>
    </div>
  );
}

function Connector({ label }: { label: string }) {
  return (
    <div aria-hidden className="flex flex-col items-center py-1">
      <div className="h-6 w-px bg-stone-300" />
      <span className="rounded-sm border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-stone-500">
        {label}
      </span>
      <div className="h-6 w-px bg-stone-300" />
    </div>
  );
}

/** Bagan organisasi yayasan: Pembina → Pengawas → Pengurus Harian → Bidang. */
export function OrgChart() {
  const { pembina, pengawas, pengurus, bidang } = managementStructure;

  return (
    <div className="flex flex-col items-center">
      {pembina.map((item) => (
        <Reveal key={item.role} className="w-full max-w-xl">
          <RoleCard item={item} featured />
        </Reveal>
      ))}

      <Connector label="Pengawasan" />

      {pengawas.map((item) => (
        <Reveal key={item.role} className="w-full max-w-xl">
          <RoleCard item={item} />
        </Reveal>
      ))}

      <Connector label="Pengurus Harian" />

      <div className="grid w-full gap-4 sm:grid-cols-3">
        {pengurus.map((item, index) => (
          <Reveal key={item.role} delay={index * 0.06}>
            <RoleCard item={item} />
          </Reveal>
        ))}
      </div>

      <Connector label="Bidang & Divisi" />

      <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {bidang.map((item, index) => (
          <Reveal key={item.role} delay={index * 0.05}>
            <RoleCard item={item} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
