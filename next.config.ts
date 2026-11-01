import path from "node:path";
import type { NextConfig } from "next";

// Every page is prerendered at build time from the JSON in data/; a data refresh is a redeploy.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: path.resolve(".") },
};

export default nextConfig;
