import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@kala/contracts", "@kala/utils"],
};

export default nextConfig;
