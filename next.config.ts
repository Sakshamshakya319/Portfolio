import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

if (process.env.NODE_ENV === "development") {
  void initOpenNextCloudflareForDev();
}

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    const protectedHeaders = [
      { key: "Cache-Control", value: "no-store, max-age=0" },
      { key: "Pragma", value: "no-cache" },
      { key: "Referrer-Policy", value: "no-referrer" },
    ];

    return [
      { source: "/admin/login", headers: protectedHeaders },
      { source: "/api/admin/auth/:path*", headers: protectedHeaders },
    ];
  },
};

export default nextConfig;
