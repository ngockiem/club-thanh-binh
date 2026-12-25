import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        trailingSlash: true,
      }
    : {}),
  images: isGithubPages
    ? {
        loader: "custom",
        loaderFile: "./lib/image-loader.ts",
      }
    : {
        formats: ["image/webp"],
        minimumCacheTTL: 31536000,
        deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
        imageSizes: [32, 64, 96, 128, 256, 384],
      },
};

export default nextConfig;
