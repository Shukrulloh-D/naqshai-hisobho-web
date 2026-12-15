'use client'

import { sectionLabel, type Entry } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { Chip, ChipRow, Icon } from '@/shared/ui'
import styles from './FilterRow.module.css'

interface FilterRowProps {
  sections: Entry[]
  section: string | null
  onSectionChange: (key: string | null) => void
  onlyFavorites: boolean
  onOnlyFavoritesChange: (value: boolean) => void
}

/** Фильтры списка: «Избранное», «Все» и разделы плана. */
export function FilterRow({ sections, section, onSectionChange, onlyFavorites, onOnlyFavoritesChange }: FilterRowProps) {
  const { strings, language } = useStrings()
  return (
    <ChipRow>
      <Chip
        selected={onlyFavorites}
        onClick={() => onOnlyFavoritesChange(!onlyFavorites)}
        icon={
          <Icon
            name={onlyFavorites ? 'star' : 'starBorder'}
            size={18}
            className={onlyFavorites ? styles.starActive : undefined}
          />
        }
      >
        {strings.favorites}
      </Chip>
      <Chip selected={section === null} onClick={() => onSectionChange(null)}>
        {strings.allSections}
      </Chip>
      {sections.map((s) => (
        <Chip
          key={s.account.key}
          selected={section === s.account.key}
          title={`${s.account.number} · ${s.account.name[language]}`}
          onClick={() => onSectionChange(section === s.account.key ? null : s.account.key)}
        >
          {sectionLabel(s.account.name[language])}
        </Chip>
      ))}
    </ChipRow>
  )
}
