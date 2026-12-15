import { readFileSync } from 'node:fs'
import type { NextConfig } from 'next'

const { version } = JSON.parse(readFileSync('./package.json', 'utf8'))

// Сайт статический: `next build` кладет готовые файлы в out/.
// BASE_PATH нужен, если сайт открывается не из корня домена (GitHub Pages: /naqshai-hisobho-web).
const basePath = process.env.BASE_PATH ?? ''

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  reactCompiler: true,
  typedRoutes: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_APP_VERSION: version,
  },
}

export default nextConfig
