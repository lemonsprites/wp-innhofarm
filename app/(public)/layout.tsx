import { Suspense, type ReactNode } from "react";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { PreviewBanner } from "@/components/preview-banner";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollProgress />
      {/* PreviewBanner membaca cookies (draftMode) -> wajib di dalam Suspense
          agar static shell halaman tetap bisa diprerender. */}
      <Suspense fallback={null}>
        <PreviewBanner />
      </Suspense>
      <SiteHeader />
      <main className="flex flex-1 flex-col">{children}</main>
      <SiteFooter />
    </>
  );
}
