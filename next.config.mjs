// next.config.mjs
import fs from 'node:fs'

const isDev = process.argv.includes('dev') || process.env.NODE_ENV === 'development'
const isBuild = process.argv.includes('build') || process.env.NODE_ENV === 'production'

// Only start Velite if a config exists
const hasVeliteConfig =
  fs.existsSync('./velite.config.ts') ||
  fs.existsSync('./velite.config.mts') ||
  fs.existsSync('./velite.config.js') ||
  fs.existsSync('./velite.config.mjs')

if (!process.env.VELITE_STARTED && (isDev || isBuild) && hasVeliteConfig) {
  process.env.VELITE_STARTED = '1'
  const { build } = await import('velite')
  await build({ watch: isDev, clean: !isDev })
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // ✅ Turbopack config (no boolean aliases!)
  turbopack: {
    // Teach Turbopack how to load odd file types it encounters in node_modules
    rules: {
      '*.md': ['raw-loader'],   // Markdown as raw text
      '*.exe': ['raw-loader'],  // native binaries treated as raw to avoid “unknown module type”
    },
  },

  // ✅ Webpack fallback (prod build / --no-turbo)
  webpack: (config) => {
    // Boolean aliases are fine in webpack; they prevent accidental client bundling
    Object.assign(config.resolve.alias ??= {}, {
      '@esbuild/win32-x64': false,
      '@esbuild/win32-ia32': false,
      '@esbuild/win32-arm64': false,
      '@esbuild/darwin-x64': false,
      '@esbuild/darwin-arm64': false,
      '@esbuild/linux-x64': false,
      '@esbuild/linux-arm64': false,
    })

    config.module.rules.push(
      { test: /\.md$/i, type: 'asset/source' },
      { test: /\.exe$/i, type: 'asset/resource' }
    )
    return config
  },
}

export default nextConfig
