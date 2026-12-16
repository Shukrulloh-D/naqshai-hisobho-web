import type { MetadataRoute } from 'next'
import { accountHref, readCatalog } from '@/entities/account/server'
import { SITE_URL } from '@/shared/config'

export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const catalog = await readCatalog()
  const accounts = catalog.domains.flatMap((domain) =>
    catalog.entries(domain).map(({ account }) => `${accountHref(domain, account.number)}/`),
  )
  return ['/', '/accounts/', '/quiz/', ...accounts].map((path) => ({ url: `${SITE_URL}${path}` }))
}
