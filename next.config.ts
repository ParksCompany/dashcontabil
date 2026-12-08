import type { NextConfig } from "next";

// Definida apenas no build do GitHub Pages, onde o site fica em uma subpasta.
const pagesBasePath = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  ...(pagesBasePath && { output: "export", basePath: pagesBasePath }),
  agentRules: false,
  devIndicators: { position: "bottom-right" },
  experimental: { agentUpgrade: false },
  // A exportação estática ainda não aceita estes dois recursos.
  cacheComponents: !pagesBasePath,
  partialPrefetching: !pagesBasePath,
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
