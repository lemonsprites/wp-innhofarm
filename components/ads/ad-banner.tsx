"use client";

import { useEffect, useRef } from "react";
import { adsenseClient, isAdsenseEnabled, isValidAdSlot } from "@/lib/ads";

interface AdBannerProps {
  /** Slot ID unit iklan dari Google AdSense (env NEXT_PUBLIC_ADSENSE_SLOT_*). */
  slot?: string;
  className?: string;
  format?: "auto" | "fluid" | "rectangle" | "horizontal" | "vertical";
  layoutKey?: string;
  /** Tinggi minimum untuk mencegah layout shift (CLS) saat iklan muncul. */
  minHeightClass?: string;
}

/**
 * Slot iklan Google AdSense (Client Component).
 * `adsbygoogle.push({})` hanya dijalankan di browser (useEffect) sehingga aman
 * untuk static build / prerender. Tidak merender apa pun bila env AdSense kosong.
 */
export function AdBanner({
  slot,
  className = "",
  format = "auto",
  layoutKey,
  minHeightClass = "min-h-[90px]",
}: AdBannerProps) {
  const pushed = useRef(false);
  const enabled = isAdsenseEnabled() && isValidAdSlot(slot);

  useEffect(() => {
    if (!enabled || pushed.current) return;
    pushed.current = true;
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch {
      // Abaikan bila script AdSense diblokir atau belum selesai dimuat.
    }
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className={className} data-ad-container>
      <ins
        className={`adsbygoogle block w-full ${minHeightClass}`}
        style={{ display: "block" }}
        data-ad-client={adsenseClient()}
        data-ad-slot={slot?.trim()}
        data-ad-format={format}
        data-full-width-responsive="true"
        data-ad-layout-key={layoutKey}
      />
    </div>
  );
}
