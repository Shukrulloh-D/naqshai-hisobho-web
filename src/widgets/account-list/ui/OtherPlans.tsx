'use client'

import type { Catalog } from '@/entities/account'
import { preferences, usePreferences, useStrings } from '@/entities/preferences'
import { accountFilter } from '@/features/account-filter'
import { Chip, ChipRow } from '@/shared/ui'

interface OtherPlansProps {
  catalog: Catalog
  query: string
  hasSection: boolean
}

// Здесь пусто, но счет есть рядом: в других разделах этого плана или в другом плане.
export function OtherPlans({ catalog, query, hasSection }: OtherPlansProps) {
  const { domain } = usePreferences()
  const { strings, language } = useStrings()
  const count = (d: typeof domain) => catalog.search(d, query, language).entries.length

  const here = hasSection ? count(domain) : 0
  const others = catalog.domains.filter((d) => d !== domain).map((d) => ({ domain: d, count: count(d) }))

  return (
    <ChipRow>
      {here > 0 && (
        <Chip selected={false} onClick={() => accountFilter.setSection(null)}>
          {strings.allSections} · {here}
        </Chip>
      )}
      {others
        .filter((other) => other.count > 0)
        .map((other) => (
          <Chip
            key={other.domain}
            selected={false}
            onClick={() => {
              preferences.setDomain(other.domain)
              accountFilter.setSection(null)
            }}
          >
            {strings.domainShort[other.domain]} · {other.count}
          </Chip>
        ))}
    </ChipRow>
  )
}
