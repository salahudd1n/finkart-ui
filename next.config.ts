import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Static export build output for upload-style hosting.
   * This app is currently a static marketing page, so `out/` is sufficient.
   */
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
