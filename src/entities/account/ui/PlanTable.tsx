import { ACCOUNT_DOMAINS } from '@/shared/config'
import type { Strings } from '@/shared/i18n'
import type { PlanCounts } from '../lib/plan'
import { planHref } from '../lib/slug'
import { CatalogLink } from './CatalogLink'
import styles from './PlanTable.module.css'

// Четыре плана: название, документ, сколько счетов.
export function PlanTable({ counts, strings }: { counts: PlanCounts; strings: Strings }) {
  return (
    <ul className={styles.table}>
      {ACCOUNT_DOMAINS.map((d) => (
        <li key={d}>
          <CatalogLink href={planHref(d)}>
            <span className={styles.name}>{strings.domainFull[d]}</span>
            <span className={styles.source}>{strings.planSource[d]}</span>
            <span className={styles.count}>{counts[d]}</span>
          </CatalogLink>
        </li>
      ))}
    </ul>
  )
}
