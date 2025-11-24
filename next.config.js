/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Disable ESLint during build for faster deployment
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Disable TypeScript checking during build for faster deployment
    ignoreBuildErrors: true,
  },
  experimental: {
    turbo: {},
  },
}

module.exports = nextConfig