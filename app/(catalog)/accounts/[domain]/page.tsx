import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { planHref, readCatalog, toPlan } from '@/entities/account/server'
import { ACCOUNT_DOMAINS, APP_BRAND, oneOf } from '@/shared/config'
import { STRINGS } from '@/shared/i18n'
import { PlanOverview } from '@/widgets/account-details'

type Props = PageProps<'/accounts/[domain]'>

export const dynamicParams = false

export function generateStaticParams() {
  return ACCOUNT_DOMAINS.map((domain) => ({ domain }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { domain } = await params
  if (!oneOf(ACCOUNT_DOMAINS, domain)) return {}
  const title = STRINGS.tj.domainFull[domain]
  const description = `${STRINGS.ru.domainFull[domain]} Республики Таджикистан · ${STRINGS.ru.planSource[domain]} · ${STRINGS.en.domainFull[domain]}`
  const url = `${planHref(domain)}/`
  return { title, description, alternates: { canonical: url }, openGraph: { title: `${title} · ${APP_BRAND}`, description, url } }
}

export default async function PlanPage({ params }: Props) {
  const { domain } = await params
  if (!oneOf(ACCOUNT_DOMAINS, domain)) notFound()
  return <PlanOverview plan={toPlan(await readCatalog(), domain)} />
}
