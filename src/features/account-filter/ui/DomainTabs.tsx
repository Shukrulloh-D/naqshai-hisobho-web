'use client'

import { usePathname } from 'next/navigation'
import { openInCatalog, parseCatalogPath, planHref } from '@/entities/account'
import { preferences, usePreferences, useStrings } from '@/entities/preferences'
import { ACCOUNT_DOMAINS } from '@/shared/config'
import { accountFilter } from '../model/filter'
import styles from './DomainTabs.module.css'

export function DomainTabs() {
  const { domain } = usePreferences()
  const { strings } = useStrings()
  const accountOpen = !!parseCatalogPath(usePathname())?.slug

  return (
    <div className={styles.tabs} role="group" aria-label={strings.chart}>
      {ACCOUNT_DOMAINS.map((d) => (
        <button
          key={d}
          type="button"
          aria-pressed={d === domain}
          title={strings.domainFull[d]}
          onClick={() => {
            preferences.setDomain(d)
            accountFilter.setSection(null)
            // У плана свой адрес. Листание вкладок не засоряет историю, а из карточки можно вернуться.
            openInCatalog(planHref(d), { replace: !accountOpen })
          }}
        >
          {strings.domainShort[d]}
        </button>
      ))}
    </div>
  )
}
