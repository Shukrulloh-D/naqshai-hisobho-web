import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { accountHref, readCatalog, toDetails } from '@/entities/account/server'
import { APP_BRAND } from '@/shared/config'
import { AccountDetails } from '@/widgets/account-details'

type Props = PageProps<'/accounts/[domain]/[number]'>

export const dynamicParams = false

export async function generateStaticParams() {
  const catalog = await readCatalog()
  return catalog.domains.flatMap((domain) => catalog.entries(domain).map(({ slug }) => ({ number: slug, domain })))
}

async function findEntry({ params }: Props) {
  const { number, domain } = await params
  const catalog = await readCatalog()
  const entry = catalog.findBySlug(domain, decodeURIComponent(number))
  return entry && { entry, catalog }
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const found = await findEntry(props)
  if (!found) return {}
  const { number, domain, name, description } = found.entry.account
  const title = `${number} — ${name.tj}`
  const text = [name.ru, name.en, description.ru || description.tj].filter(Boolean).join(' · ').slice(0, 300)
  const url = `${accountHref(domain, number)}/`
  return {
    title,
    description: text,
    alternates: { canonical: url },
    openGraph: { title: `${title} · ${APP_BRAND}`, description: text, url, type: 'article' },
  }
}

export default async function AccountPage(props: Props) {
  const found = await findEntry(props)
  if (!found) notFound()
  const details = toDetails(found.entry, found.catalog)
  // Разметка schema.org: поисковик понимает, что это термин из справочника с кодом.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    termCode: details.number,
    name: details.name.tj,
    alternateName: [details.name.ru, details.name.en].filter(Boolean),
    description: details.description.ru || details.description.tj || undefined,
    inDefinedTermSet: details.ancestors[0]?.name.tj ?? details.name.tj,
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replaceAll('<', '\\u003c') }} />
      <AccountDetails account={details} />
    </>
  )
}
