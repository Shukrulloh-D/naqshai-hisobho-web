import type { Metadata } from 'next'
import { planCounts, readCatalog } from '@/entities/account/server'
import { PlanIndex } from '@/widgets/account-details'

export const metadata: Metadata = {
  title: 'Маълумотнома · Справочник',
  alternates: { canonical: '/accounts/' },
}

export default async function AccountsPage() {
  return <PlanIndex counts={planCounts(await readCatalog())} />
}
