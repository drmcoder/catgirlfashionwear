import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // One main address for search engines: www goes to the bare domain
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.catgirlfashion.co.in" }],
        destination: "https://catgirlfashion.co.in/:path*",
        permanent: true,
      },
    ];
  },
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
