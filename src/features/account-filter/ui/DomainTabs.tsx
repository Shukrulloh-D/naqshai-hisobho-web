'use client'

import { preferences, usePreferences, useStrings } from '@/entities/preferences'
import { ACCOUNT_DOMAINS } from '@/shared/config'
import { Chip, ChipRow } from '@/shared/ui'
import { accountFilter } from '../model/filter'
import styles from './DomainTabs.module.css'

export function DomainTabs() {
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
              preferences.setDomain(d)
              accountFilter.setSection(null)
            }}
          >
            {strings.domainShort[d]}
          </Chip>
        ))}
      </ChipRow>
      <p className={styles.caption}>{strings.domainFull[domain]}</p>
    </div>
  )
}
