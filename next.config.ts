
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    output: 'export',
    trailingSlash: true,

    reactCompiler: false,
    poweredByHeader: false,

    images: {
        // Disable Image Optimization for static export
        unoptimized: true,
    },

    compress: true,

    experimental: {
        optimizePackageImports: ['@fortawesome/react-fontawesome'],
    },

    turbopack: {
        root: __dirname,
    },
};

export default nextConfig;
