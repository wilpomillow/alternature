// next.config.mjs

/** @type {import('next').NextConfig} */
const nextConfig = {
  // If you’re deploying to Vercel with Server/Route handlers, DO NOT use output: "export"
  // output: "export",

  images: {
    unoptimized: true,
  },

  eslint: {
    ignoreDuringBuilds: true,
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  webpack: (config) => {
    config.module.rules.push(
      { test: /\.md$/i, type: "asset/source" },
      { test: /\.exe$/i, type: "asset/resource" }
    )
    return config
  },
}

export default nextConfig
