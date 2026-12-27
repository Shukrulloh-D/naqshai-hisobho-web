import { ACCOUNT_DOMAINS, type AccountDomain } from '@/shared/config'
import type { Localized } from '@/shared/i18n'
import type { Catalog } from '../model/catalog'
import type { Entry } from '../model/types'

interface PlanItem {
  number: string
  name: Localized
}

// Оглавление плана: разделы и группы сразу под ними.
export interface Plan {
  domain: AccountDomain
  count: number
  sections: (PlanItem & { groups: PlanItem[] })[]
}

const toItem = ({ account: { number, name } }: Entry): PlanItem => ({ number, name })

export function toPlan(catalog: Catalog, domain: AccountDomain): Plan {
  return {
    domain,
    count: catalog.entries(domain).length,
    sections: catalog.sections(domain).map((section) => ({ ...toItem(section), groups: section.children.map(toItem) })),
  }
}

export type PlanCounts = Record<AccountDomain, number>

export function planCounts(catalog: Catalog): PlanCounts {
  return Object.fromEntries(ACCOUNT_DOMAINS.map((d) => [d, catalog.entries(d).length])) as PlanCounts
}
