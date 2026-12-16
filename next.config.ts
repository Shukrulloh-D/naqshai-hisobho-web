import { readFileSync } from 'node:fs'
import type { NextConfig } from 'next'

const { version } = JSON.parse(readFileSync('./package.json', 'utf8'))

// Адрес сайта для canonical, sitemap и Open Graph. Vercel сам передает основной домен проекта.
const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://naqshai-hisobho-web.vercel.app')

// Сайт статический: `next build` кладет готовые файлы в out/.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  reactCompiler: true,
  typedRoutes: true,
  env: {
    NEXT_PUBLIC_APP_VERSION: version,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
}

export default nextConfig
