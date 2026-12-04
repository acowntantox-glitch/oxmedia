import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Year for the footer copyright, fixed at build time (Cache Components forbids reading the
  // clock while prerendering). Each deploy picks up the current year.
  env: { NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()) },
  turbopack: {
    rules: {
      // Tailwind v4 runs as a Turbopack loader (the Next 16.4 template default; no postcss.config needed).
      // Global CSS only: running it on *.module.css re-emits them as plain CSS and breaks CSS Modules.
      "*.css": {
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
