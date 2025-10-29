import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // Use the built-in unoptimized mode to serve images directly from /public
    // This avoids optimizer issues during local dev or static export
    unoptimized: true,
  },
};

export default nextConfig;
