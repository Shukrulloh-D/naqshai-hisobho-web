import type { MetadataRoute } from 'next'
import { accountHref, planHref, readCatalog } from '@/entities/account/server'
import { SITE_URL } from '@/shared/config'

export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const catalog = await readCatalog()
  const accounts = catalog.domains.flatMap((domain) =>
    catalog.entries(domain).map(({ account }) => `${accountHref(domain, account.number)}/`),
  )
  const plans = catalog.domains.map((domain) => `${planHref(domain)}/`)
  return ['/', '/accounts/', '/quiz/', '/entries/', ...plans, ...accounts].map((path) => ({ url: `${SITE_URL}${path}` }))
}
