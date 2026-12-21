"use client";

import { useEffect } from "react";

const PROTECTED_SELECTOR =
  "img, video, audio, picture, canvas, [data-protected-content]";

/**
 * Perlindungan best-effort media & dokumentasi di sisi browser:
 * blokir menu konteks (klik kanan / long-press) dan drag-start pada media,
 * serta seluruh area konten yang ditandai `data-protected-content`.
 *
 * Ini bukan pengganti proteksi server: file yang tampil di browser tetap bisa
 * diakses lewat jaringan dengan cara tertentu. Proteksi utama ada pada proxy
 * media `/media/...` dan pembatasan REST API WordPress di mu-plugin.
 */
export function MediaProtection() {
  useEffect(() => {
    const isProtected = (target: EventTarget | null) =>
      target instanceof Element &&
      Boolean(target.closest(PROTECTED_SELECTOR));

    const handleContextMenu = (event: MouseEvent) => {
      if (isProtected(event.target)) event.preventDefault();
    };

    const handleDragStart = (event: DragEvent) => {
      if (isProtected(event.target)) event.preventDefault();
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("dragstart", handleDragStart);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("dragstart", handleDragStart);
    };
  }, []);

  return null;
}
