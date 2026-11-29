import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // We leave "cacheComponents" off on purpose. Every screen in this app is
  // private and per-user, so classic dynamic rendering is simpler and enough.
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
