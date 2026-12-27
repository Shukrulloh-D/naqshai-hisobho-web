'use client'

import { PlanTable, type PlanCounts } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { useTitle } from '@/shared/lib/react'
import styles from './Plan.module.css'

// Справочник без открытого счета: на широком экране справа — список планов.
export function PlanIndex({ counts }: { counts: PlanCounts }) {
  const { strings } = useStrings()
  useTitle(strings.plans)

  return (
    <article className={styles.page}>
      <h1>{strings.plans}</h1>
      <p className={styles.meta}>{strings.plansLead}</p>
      <PlanTable counts={counts} strings={strings} />
    </article>
  )
}
