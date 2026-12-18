import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  images: {
    qualities: [75, 85],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      {
        // Un solo dominio oficial para Google: apurimay.vip, sin www.
        source: "/:path*",
        has: [{ type: "host", value: "www.apurimay.vip" }],
        destination: "https://apurimay.vip/:path*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
