/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['shared', 'ui'],
  experimental: {
    appDir: false, // Using pages directory
  },
}

module.exports = nextConfig
