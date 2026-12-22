import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["10.131.129.234"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
