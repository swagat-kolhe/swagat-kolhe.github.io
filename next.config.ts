import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // Required for static export
  },
  // No basePath or assetPrefix needed for swagat-kolhe.github.io
};

export default nextConfig;
