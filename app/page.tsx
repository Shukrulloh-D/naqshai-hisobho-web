import type { Metadata } from 'next'
import { readCatalog } from '@/entities/account/server'
import { ACCOUNT_DOMAINS, type AccountDomain } from '@/shared/config'
import { Landing } from '@/widgets/landing'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default async function HomePage() {
  const catalog = await readCatalog()
  // Цифры считаются из данных при сборке: обновились данные — обновились и цифры.
  const counts = Object.fromEntries(ACCOUNT_DOMAINS.map((d) => [d, catalog.entries(d).length])) as Record<AccountDomain, number>
  const { key, domain, number, name } = (catalog.findBySlug('credit', '10101') ?? catalog.entries('credit')[0]!).account
  return <Landing counts={counts} sample={{ key, domain, number, name }} />
}
