import type { NextConfig } from "next";

const DEFAULT_WORDPRESS_URL = "https://cms.innhofarm.org";

/** Base URL WordPress/CMS tanpa trailing slash (dipakai untuk redirect admin). */
function resolveWordPressBaseUrl(): string {
  const raw = process.env.WORDPRESS_API_URL ?? DEFAULT_WORDPRESS_URL;
  try {
    return new URL(raw).toString().replace(/\/+$/, "");
  } catch {
    return DEFAULT_WORDPRESS_URL;
  }
}

function parseWordPressHost(): { protocol: "http" | "https"; hostname: string } {
  const raw = process.env.WORDPRESS_API_URL ?? DEFAULT_WORDPRESS_URL;
  try {
    const url = new URL(raw);
    return {
      protocol: url.protocol === "http:" ? "http" : "https",
      hostname: url.hostname,
    };
  } catch {
    return { protocol: "https", hostname: "cms.innhofarm.org" };
  }
}

const wordpressHost = parseWordPressHost();
const wordpressBaseUrl = resolveWordPressBaseUrl();

const nextConfig: NextConfig = {
  // Build standalone (server.js mandiri + node_modules minimal) dipakai
  // GitHub Actions untuk deploy ke cPanel Node.js App.
  output: process.env.BUILD_STANDALONE === "1" ? "standalone" : undefined,
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // URL lama halaman profil diarahkan permanen ke /profil.
      {
        source: "/tentang-kami",
        destination: "/profil",
        permanent: true,
      },
      // Fitur crowdfunding kini disebut Fitur Kontribusi.
      {
        source: "/crowdfunding",
        destination: "/kontribusi",
        permanent: true,
      },
      // Pintasan mode Reels & Story (feed vertikal scroll tanpa batas).
      {
        source: "/reels",
        destination: "/video",
        permanent: true,
      },
      {
        source: "/video/reels",
        destination: "/video",
        permanent: true,
      },
      // Pintasan admin: langsung ke WordPress Admin di subdomain CMS
      // (termasuk halaman auth/login bawaan WordPress).
      {
        source: "/admin",
        destination: `${wordpressBaseUrl}/wp-admin/`,
        permanent: false,
      },
      {
        source: "/wp-admin",
        destination: `${wordpressBaseUrl}/wp-admin/`,
        permanent: false,
      },
      {
        source: "/wp-admin/:path*",
        destination: `${wordpressBaseUrl}/wp-admin/:path*`,
        permanent: false,
      },
      {
        source: "/wp-login.php",
        destination: `${wordpressBaseUrl}/wp-login.php`,
        permanent: false,
      },
    ];
  },
  images: {
    // Di sebagian lingkungan (sandbox/NAT64 64:ff9b::/96), host WordPress
    // ter-resolve ke alamat non-unicast sehingga optimizer Next menolak URL
    // remote dengan "url parameter is not allowed". Aman diaktifkan karena
    // remotePatterns di bawah membatasi hanya host & path uploads WordPress.
    dangerouslyAllowLocalIP: true,
    // Izinkan next/image mengoptimasi media dari WordPress.
    remotePatterns: [
      {
        protocol: wordpressHost.protocol,
        hostname: wordpressHost.hostname,
        pathname: "/wp-content/uploads/**",
      },
      // Avatar penulis dari profil WordPress (Gravatar).
      {
        protocol: "https",
        hostname: "secure.gravatar.com",
        pathname: "/avatar/**",
      },
      // Thumbnail fallback untuk video YouTube/Shorts.
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
