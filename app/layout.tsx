import type { Metadata, Viewport } from "next";
import { Jost, Roboto } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { adsenseClient, isAdsenseEnabled } from "@/lib/ads";
import { siteConfig } from "@/lib/site";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const defaultTitle = siteConfig.seoTitle;
const defaultOgImageUrl = new URL(siteConfig.ogImage.path, siteConfig.url).toString();

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.shortName,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "Yayasan Mitra Innhofarm Nusantara",
    "Innhofarm",
    "yayasan pertanian Ciamis",
    "pertanian berkelanjutan",
    "pemberdayaan masyarakat",
    "ketahanan pangan",
    "inovasi pertanian",
    "Ciamis",
    "Jawa Barat",
    "Nusantara",
  ],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: defaultTitle,
    description: siteConfig.description,
    url: siteConfig.url,
    images: [
      {
        url: defaultOgImageUrl,
        secureUrl: defaultOgImageUrl,
        width: siteConfig.ogImage.width,
        height: siteConfig.ogImage.height,
        alt: siteConfig.ogImage.alt,
        type: siteConfig.ogImage.type,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
    images: [
      {
        url: defaultOgImageUrl,
        alt: siteConfig.ogImage.alt,
      },
    ],
  },
  robots: { index: true, follow: true },
  appleWebApp: {
    capable: true,
    title: siteConfig.shortName,
    statusBarStyle: "default",
  },
  ...(isAdsenseEnabled()
    ? { other: { "google-adsense-account": adsenseClient() } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#1E7042",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${roboto.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-stone-50 font-sans text-stone-900">
        {children}
        {isAdsenseEnabled() ? (
          <Script
            id="adsense-script"
            async
            strategy="afterInteractive"
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient()}`}
          />
        ) : null}
      </body>
    </html>
  );
}
