import type { NextConfig } from "next";
import { ARTICLE_REDIRECTS } from "./lib/redirects";

const nextConfig: NextConfig = {
  async redirects() {
    return ARTICLE_REDIRECTS;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
