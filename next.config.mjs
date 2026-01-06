/** @type {import('next').NextConfig} */
const nextConfig = {
    // Specify the root directory for Turbopack to prevent it from inferring the home directory
    compress: true,
    images: {
        formats: ['image/webp', 'image/avif'],
    },
    experimental: {
        optimizeCss: true,
    },
};

export default nextConfig;
