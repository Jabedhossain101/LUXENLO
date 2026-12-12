import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ['@luxenlo/ui', '@luxenlo/types', '@luxenlo/validation'],
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75, 82, 85, 95],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920, 2560, 3840],
    imageSizes: [96, 160, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
