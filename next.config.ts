import type { NextConfig } from "next";

const BIRDHOST_URL = "https://birdhost.cloud/";

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    cpus: 1,
    workerThreads: false,
  },
  images: {
    unoptimized: true,
    qualities: [75, 80, 85, 90, 95],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/hosting", destination: BIRDHOST_URL, permanent: true },
      { source: "/hosting/:path*", destination: BIRDHOST_URL, permanent: true },
      { source: "/domains", destination: BIRDHOST_URL, permanent: true },
      { source: "/domains/:path*", destination: BIRDHOST_URL, permanent: true },
      { source: "/services/domain-hosting", destination: BIRDHOST_URL, permanent: true },
      { source: "/services/domain-hosting/:path*", destination: BIRDHOST_URL, permanent: true },
    ];
  },
};

export default nextConfig;
