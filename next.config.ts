import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  typedRoutes: true,
  images: {
    remotePatterns: [
      // Add external image domains here as needed.
      // Example:
      // { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
}

export default nextConfig
