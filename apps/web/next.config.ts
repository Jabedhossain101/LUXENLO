import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ['@luxenlo/ui', '@luxenlo/types', '@luxenlo/validation'],
};

export default nextConfig;
