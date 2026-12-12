import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,

  images: {
    qualities: [60, 65, 70, 75, 80, 85, 90, 95, 100],

    deviceSizes: [640, 750, 828, 1080, 1200],

    imageSizes: [16, 32, 64, 128, 256, 384],

    remotePatterns: [
      {
        protocol: "https",
        hostname: "cms.tripstomarrakech.com",
        pathname: "/wp-content/uploads/**",
      },
    ],

    formats: ["image/webp", "image/avif"],

    // Cache les images optimisées pendant 24 heures minimum
    minimumCacheTTL: 86400,
  },

  experimental: {
    staticGenerationMaxConcurrency: 2,
    staticGenerationRetryCount: 3,
    cpus: 2,
    optimizePackageImports: ["lucide-react"],
  },

  async redirects() {
    return [
      {
        source: "/blog/things-to-do-in-tangier-best-attractions-places-to-visit",
        destination: "/blog/what-to-see-in-tangier-best-attractions-things-to-do",
        permanent: true,
      },
      {
        source: "/blog/morocco-walking-tour-best-cities-and-walking-holidayscopy-seo-title",
        destination: "/blog/morocco-walking-tour-best-cities-and-walking-holidays",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.tripstomarrakech.com",
          },
        ],
        destination: "https://tripstomarrakech.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
