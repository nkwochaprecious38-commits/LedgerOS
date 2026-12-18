/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Self-contained server bundle: ideal for Hostinger Node.js hosting / any VPS.
  output: 'standalone',
  poweredByHeader: false,
  images: { remotePatterns: [] },
  eslint: { ignoreDuringBuilds: true },
  experimental: { serverActions: { bodySizeLimit: '8mb' } },
};
export default nextConfig;
