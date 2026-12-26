import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    output: 'export',
    reactCompiler: false,
    poweredByHeader: false,
    images: {
        // ✅ Disable Image Optimization to preserve original quality
        unoptimized: true,
    },
    compress: true,
    experimental: {
        // Optimize CSS
        optimizePackageImports: ['@fortawesome/react-fontawesome'],
    },
    turbopack: {
        root: __dirname,
    },
};

export default nextConfig;
