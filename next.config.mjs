// next.config.mjs

/** @type {import('next').NextConfig} */
const nextConfig = {
  // If you’re deploying to Vercel with Server/Route handlers, DO NOT use output: "export"
  // output: "export",

  images: {
    unoptimized: true,
  },

  webpack: (config) => {
    // Only keep these rules if you really import .md/.exe anywhere.
    // If you don’t import them, delete these two rules entirely.
    config.module.rules.push(
      { test: /\.md$/i, type: "asset/source" },
      { test: /\.exe$/i, type: "asset/resource" }
    )
    return config
  },
}

export default nextConfig
