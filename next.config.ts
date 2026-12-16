import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  async redirects() {
    // Only unprefixed legacy routes use the saved language. Explicit URLs always win.
    const routes = ["/", "/software/:slug*", "/architecture", "/applications", "/research", "/about"];
    return routes.flatMap((source) => {
      const path = source === "/" ? "" : source;
      return [
        {
          source,
          has: [{ type: "cookie" as const, key: "deepmatrix-locale", value: "zh" }],
          destination: `/zh${path}`,
          permanent: false,
        },
        { source, destination: `/en${path}`, permanent: false },
      ];
    });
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
