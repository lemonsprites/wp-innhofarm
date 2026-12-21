import type { WpAgenda } from "./wp/types";

export const AGENDA_STATUS_LABEL: Record<WpAgenda["status"], string> = {
  upcoming: "Mendatang",
  ongoing: "Sedang berlangsung",
  past: "Selesai",
};

export const AGENDA_STATUS_CLASS: Record<WpAgenda["status"], string> = {
  upcoming: "bg-gold text-stone-900",
  ongoing: "bg-emerald-700 text-white",
  past: "bg-stone-200 text-stone-700",
};

export const AGENDA_MODE_LABEL: Record<WpAgenda["mode"], string> = {
  offline: "Tatap muka",
  online: "Daring",
  hybrid: "Hibrida",
};
