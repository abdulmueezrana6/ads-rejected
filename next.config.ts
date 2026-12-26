
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    output: 'export',
    reactCompiler: false,
    poweredByHeader: false,

    images: {
        // Disable Image Optimization
        unoptimized: true,
    },

    compress: true,

    experimental: {
        optimizePackageImports: ['@fortawesome/react-fontawesome'],
    },

    turbopack: {
        root: process.cwd(),
    },
};

export default nextConfig;
