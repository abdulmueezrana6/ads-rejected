import type { NextConfig } from 'next';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const nextConfig: NextConfig = {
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
