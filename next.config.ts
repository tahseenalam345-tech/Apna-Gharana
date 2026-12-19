import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 68, 75],
    deviceSizes: [360, 480, 640, 828, 1080, 1280],
    imageSizes: [64, 96, 128, 256, 384],
    minimumCacheTTL: 2678400,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
  experimental: { optimizePackageImports: ["lucide-react"] },
};
export default nextConfig;
