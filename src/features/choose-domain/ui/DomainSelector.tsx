'use client'

import { preferencesActions, usePreferences, useStrings } from '@/entities/preferences'
import { ACCOUNT_DOMAINS } from '@/shared/config/domains'
import { Chip, ChipRow } from '@/shared/ui'
import styles from './DomainSelector.module.css'

/** Переключатель плана счетов: кредитные, исламские, предприятия, бюджетные. */
export function DomainSelector({ onChange }: { onChange?: () => void }) {
  const { domain } = usePreferences()
  const { strings } = useStrings()
  return (
    <div>
      <ChipRow label={strings.chart}>
        {ACCOUNT_DOMAINS.map((d) => (
          <Chip
            key={d}
            variant="filled"
            selected={d === domain}
            onClick={() => {
              preferencesActions.setDomain(d)
              onChange?.()
            }}
          >
            {strings.domainShort[d]}
          </Chip>
        ))}
      </ChipRow>
      <p className={styles.full}>{strings.domainFull[domain]}</p>
    </div>
  )
}
