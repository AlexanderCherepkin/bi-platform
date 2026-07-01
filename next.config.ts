import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  productionBrowserSourceMaps: false,
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ["recharts", "lucide-react", "@radix-ui/react-icons"],
  },
};

export default nextConfig;
