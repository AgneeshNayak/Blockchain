import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    // any needed experimental config
  },
  typescript: {
    ignoreBuildErrors: true, // Same rationale for rapid Docker builds, adjust in production pipeline depending on strategy
  }
};

export default nextConfig;
