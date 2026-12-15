'use client'

import { useStrings } from '@/entities/preferences'
import { Icon, IconButton } from '@/shared/ui'
import { accountFilter, useAccountFilter } from '../model/filter'
import styles from './SearchField.module.css'

export function SearchField() {
  const { query } = useAccountFilter()
  const { strings } = useStrings()

  return (
    <form role="search" className={styles.field} onSubmit={(e) => e.preventDefault()}>
      <Icon name="search" className={styles.icon} />
      <input
        type="search"
        className={styles.input}
        value={query}
        placeholder={strings.searchHint}
        aria-label={strings.searchHint}
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => accountFilter.setQuery(e.target.value)}
        onKeyDown={(e) => e.key === 'Escape' && accountFilter.setQuery('')}
      />
      {query && <IconButton icon="clear" label={strings.clearSearch} onClick={() => accountFilter.setQuery('')} />}
    </form>
  )
}
