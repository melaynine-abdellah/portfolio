import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a phone open the dev server over the home Wi-Fi or Tailscale.
  allowedDevOrigins: ["192.168.100.46", "100.72.16.0"],
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
