import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const withMDX = createMDX({
  options: {
    // Frontmatter is validated by the content readers. These plugins make
    // project and blog files valid MDX, add tables and highlight code at build time.
    remarkPlugins: ["remark-frontmatter", "remark-gfm"],
    rehypePlugins: [["rehype-pretty-code", { theme: "github-dark-dimmed" }]],
  },
});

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

export default withMDX(nextConfig);
