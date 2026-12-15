import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { readCatalog, toDetails } from '@/entities/account/server'
import { AccountDetails } from '@/widgets/account-details'

type Props = PageProps<'/account/[domain]/[slug]'>

export const dynamicParams = false

export async function generateStaticParams() {
  const catalog = await readCatalog()
  return catalog.domains.flatMap((domain) => catalog.entries(domain).map(({ slug }) => ({ domain, slug })))
}

async function findEntry({ params }: Props) {
  const { domain, slug } = await params
  return (await readCatalog()).findBySlug(domain, decodeURIComponent(slug))
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const entry = await findEntry(props)
  if (!entry) return {}
  const { number, name, description } = entry.account
  return {
    title: `${number} — ${name.tj}`,
    description: [name.ru, name.en, description.ru].filter(Boolean).join(' · ').slice(0, 300),
  }
}

export default async function AccountPage(props: Props) {
  const entry = await findEntry(props)
  if (!entry) notFound()
  return <AccountDetails account={toDetails(entry)} />
}
