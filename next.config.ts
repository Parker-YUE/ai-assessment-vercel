import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel 支持服务端渲染，不需要静态导出
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
