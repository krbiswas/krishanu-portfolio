import type { NextConfig } from "next";
import { BASE_PATH } from "./src/lib/basePath";

// GitHub Pages serves this repo at /krishanu-portfolio/, not at the domain root,
// so every route and asset needs that prefix baked in at build time.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: BASE_PATH,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
