import { Suspense, type ReactNode } from "react";
import { MediaProtection } from "@/components/media-protection";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { PreviewBanner } from "@/components/preview-banner";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <MediaProtection />
      <ScrollProgress />
      {/* PreviewBanner membaca cookies (draftMode) -> wajib di dalam Suspense
          agar static shell halaman tetap bisa diprerender. */}
      <Suspense fallback={null}>
        <PreviewBanner />
      </Suspense>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-emerald-700 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Lewati ke konten utama
      </a>
      <SiteHeader />
      <main id="konten" tabIndex={-1} className="flex flex-1 flex-col outline-none">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
