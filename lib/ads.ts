/**
 * Helper konfigurasi Google AdSense.
 * Semua nilai berasal dari env NEXT_PUBLIC_* (di-inline saat build).
 * Bila publisher ID / slot belum diisi, komponen iklan tidak dirender.
 */

const ADSENSE_CLIENT = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "").trim();
const ADSENSE_CLIENT_PATTERN = /^ca-pub-\d{16}$/;
const AD_SLOT_PATTERN = /^\d{6,}$/;

/** True bila NEXT_PUBLIC_ADSENSE_CLIENT berisi publisher ID valid (ca-pub-16 digit). */
export function isAdsenseEnabled(client: string = ADSENSE_CLIENT): boolean {
  return ADSENSE_CLIENT_PATTERN.test(client);
}

/** Publisher ID AdSense dari env (atau string kosong bila belum diatur). */
export function adsenseClient(): string {
  return ADSENSE_CLIENT;
}

/** Slot valid bila berisi ID numerik unit iklan (bukan kosong/placeholder). */
export function isValidAdSlot(slot: string | null | undefined): slot is string {
  return typeof slot === "string" && AD_SLOT_PATTERN.test(slot.trim());
}
