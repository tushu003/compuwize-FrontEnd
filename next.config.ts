import type { NextConfig } from "next";

const nextConfig = {
  // Ignore TypeScript build errors
  typescript: {
    ignoreBuildErrors: true,
  },
  // Ignore ESLint errors during build
  eslint: {
    ignoreDuringBuilds: false,
  },
   async redirects() {
    return [
      {
        source: '/',
        destination: '/client/log-in',
        permanent: false,
      }
    ]
  }
}
export default nextConfig;