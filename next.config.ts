import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hides the Next.js "N" badge during `npm run dev`. Build and runtime
  // errors still show. The badge never appears on the live site.
  devIndicators: false,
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
