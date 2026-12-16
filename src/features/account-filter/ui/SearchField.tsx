'use client'

import { useEffect, useRef } from 'react'
import { useStrings } from '@/entities/preferences'
import { Icon, IconButton } from '@/shared/ui'
import { accountFilter, useAccountFilter } from '../model/filter'
import styles from './SearchField.module.css'

export function SearchField() {
  const { query, focusRequested } = useAccountFilter()
  const { strings } = useStrings()
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!focusRequested) return
    input.current?.focus()
    input.current?.select()
    accountFilter.focusHandled()
  }, [focusRequested])

  return (
    <form role="search" className={styles.field} onSubmit={(e) => e.preventDefault()}>
      <Icon name="search" className={styles.icon} />
      <input
        ref={input}
        type="search"
        className={styles.input}
        value={query}
        placeholder={strings.searchHint}
        aria-label={strings.searchHint}
        aria-keyshortcuts="/ Control+K"
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => accountFilter.setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key !== 'Escape') return
          // Первый Esc очищает поиск, второй убирает фокус.
          if (query) accountFilter.setQuery('')
          else e.currentTarget.blur()
        }}
      />
      {query ? (
        <IconButton icon="clear" label={strings.clearSearch} onClick={() => accountFilter.setQuery('')} />
      ) : (
        <kbd className={styles.shortcut} title={strings.searchShortcut}>
          /
        </kbd>
      )}
    </form>
  )
}
