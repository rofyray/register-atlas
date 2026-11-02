import path from "node:path";
import type { NextConfig } from "next";

// The US app lived at the root until the landing page arrived; its old addresses keep working.
const MOVED = ["/2024", "/2024/:path*", "/album", "/table", "/compare", "/sources", "/method", "/updates", "/state/:code"];

// Every page is prerendered at build time from the JSON in data/; a data refresh is a redeploy.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: path.resolve(".") },
  async redirects() {
    return MOVED.map((source) => ({ source, destination: `/usa${source}`, permanent: true }));
  },
};

export default nextConfig;
