import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/projects/2026-portal",
        destination: "/projects/adventurex-2025",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
