import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@xenova/transformers"],
  turbopack: {
    resolveAlias: {
      sharp: "./lib/sharp-stub.ts",
    },
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      sharp: false,
    };

    return config;
  },
};

export default nextConfig;
