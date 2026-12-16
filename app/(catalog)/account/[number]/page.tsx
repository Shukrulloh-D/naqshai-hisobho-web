import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { accountHref, readCatalog } from '@/entities/account/server'
import { AccountChooser } from '@/widgets/account-details'

type Props = PageProps<'/account/[number]'>

export const dynamicParams = false

export async function generateStaticParams() {
  const catalog = await readCatalog()
  return catalog.numberSlugs.map((number) => ({ number }))
}

async function findLinks({ params }: Props) {
  const { number } = await params
  const entries = (await readCatalog()).findByNumber(decodeURIComponent(number))
  return entries.map(({ account: { key, domain, number, name } }) => ({ key, domain, number, name }))
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const links = await findLinks(props)
  const [first] = links
  if (!first) return {}
  return {
    title: links.length === 1 ? `${first.number} — ${first.name.tj}` : first.number,
    // Короткий адрес только ведет на полный; в поиске должен быть полный.
    robots: { index: false, follow: true },
    alternates: links.length === 1 ? { canonical: `${accountHref(first.domain, first.number)}/` } : undefined,
  }
}

export default async function ShortAccountPage(props: Props) {
  const links = await findLinks(props)
  if (!links.length) notFound()
  return <AccountChooser links={links} />
}
