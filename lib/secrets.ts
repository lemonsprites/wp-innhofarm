import { timingSafeEqual } from "node:crypto";

/**
 * Bandingkan secret dengan waktu konstan (aman dari timing attack).
 * Mengembalikan false bila salah satu nilai kosong.
 */
export function secretMatches(
  provided: string | null | undefined,
  expected: string | undefined,
): boolean {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
