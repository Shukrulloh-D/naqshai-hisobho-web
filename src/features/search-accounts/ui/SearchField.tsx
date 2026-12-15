'use client'

import { useStrings } from '@/entities/preferences'
import { Icon, IconButton } from '@/shared/ui'
import styles from './SearchField.module.css'

interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
}

/** Поле поиска по номеру или названию. Esc очищает. */
export function SearchField({ value, onChange }: SearchFieldProps) {
  const { strings } = useStrings()
  return (
    <form role="search" className={styles.field} onSubmit={(e) => e.preventDefault()}>
      <Icon name="search" className={styles.icon} />
      <input
        type="search"
        className={styles.input}
        value={value}
        placeholder={strings.searchHint}
        aria-label={strings.searchHint}
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onChange('')
        }}
      />
      {value !== '' && <IconButton icon="clear" label={strings.clearSearch} onClick={() => onChange('')} />}
    </form>
  )
}
