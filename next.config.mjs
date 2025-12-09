/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/TAIPG',
  assetPrefix: '/TAIPG/',
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}

export default nextConfig
