import type { NextConfig } from "next";

// Quitamos cacheComponents y partialPrefetching (venían activados por defecto):
// usamos el modelo clásico, páginas estáticas por defecto + generateStaticParams.
const nextConfig: NextConfig = {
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
