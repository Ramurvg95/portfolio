import type { NextConfig } from 'next'

// A static export: the portfolio has no server, so it can be hosted on any static host (Vercel, Netlify,
// GitHub Pages, S3 + CloudFront) with no runtime to maintain.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
}

export default nextConfig
