import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { numberToSlug, readCatalog, toDetailData } from '@/entities/account/server'
import { isAccountDomain } from '@/shared/config/domains'
import { AccountView } from '@/views/account'

// Сайт статический: страница каждого счета создается при сборке, других адресов нет.
export const dynamicParams = false

export async function generateStaticParams() {
  const catalog = await readCatalog()
  return catalog.domains.flatMap((domain) =>
    catalog.entries(domain).map((e) => ({ domain, slug: numberToSlug(e.account.number) })),
  )
}

async function findEntry(params: PageProps<'/account/[domain]/[slug]'>['params']) {
  const { domain, slug } = await params
  if (!isAccountDomain(domain)) return undefined
  const catalog = await readCatalog()
  return catalog.findBySlug(domain, decodeURIComponent(slug))
}

export async function generateMetadata({ params }: PageProps<'/account/[domain]/[slug]'>): Promise<Metadata> {
  const entry = await findEntry(params)
  if (!entry) return {}
  const { number, name, description } = entry.account
  return {
    title: `${number} — ${name.tj}`,
    description: [name.ru, name.en, description.ru].filter(Boolean).join(' · ').slice(0, 300),
  }
}

export default async function AccountPage({ params }: PageProps<'/account/[domain]/[slug]'>) {
  const entry = await findEntry(params)
  if (!entry) notFound()
  return <AccountView data={toDetailData(entry)} />
}
