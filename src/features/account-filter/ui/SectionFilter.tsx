'use client'

import { sectionLabel, type Entry } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { Chip, ChipRow, Icon } from '@/shared/ui'
import { accountFilter, useAccountFilter } from '../model/filter'

export function SectionFilter({ sections }: { sections: Entry[] }) {
  const { onlyFavorites, section } = useAccountFilter()
  const { strings, language } = useStrings()

  return (
    <ChipRow>
      <Chip
        selected={onlyFavorites}
        icon={
          <Icon
            name={onlyFavorites ? 'star' : 'starBorder'}
            size={18}
            style={onlyFavorites ? { color: 'var(--favorite)' } : undefined}
          />
        }
        onClick={() => accountFilter.setOnlyFavorites(!onlyFavorites)}
      >
        {strings.favorites}
      </Chip>
      <Chip selected={!section} onClick={() => accountFilter.setSection(null)}>
        {strings.allSections}
      </Chip>
      {sections.map(({ account }) => (
        <Chip
          key={account.key}
          selected={section === account.key}
          title={`${account.number} · ${account.name[language]}`}
          onClick={() => accountFilter.setSection(section === account.key ? null : account.key)}
        >
          {sectionLabel(account.name[language])}
        </Chip>
      ))}
    </ChipRow>
  )
}
