/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Sanity handles all image transformations via @sanity/image-url
    // Vercel's built-in optimization is disabled to avoid double-processing
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
}

export default nextConfig
