import type { NextConfig } from 'next'

/**
 * Сайт полностью статический (`next build` → папка `out/`), сервер не нужен.
 * BASE_PATH задается, если сайт лежит не в корне домена, например на GitHub Pages:
 * BASE_PATH=/naqshai-hisobho-web npm run build
 */
const basePath = process.env.BASE_PATH ?? ''

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  reactCompiler: true,
  typedRoutes: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
}

export default nextConfig
