'use client'

import Link from 'next/link'
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { AccountRow, loadCatalog, useCatalog, type Entry } from '@/entities/account'
import { preferencesActions, usePreferences, useStrings } from '@/entities/preferences'
import { DomainSelector } from '@/features/choose-domain'
import { FilterRow } from '@/features/filter-accounts'
import { SearchField } from '@/features/search-accounts'
import { FavoriteButton } from '@/features/toggle-favorite'
import { Button, CenteredMessage, Icon, IconLink, Logo, Spinner } from '@/shared/ui'
import { filterActions, useListFilter } from '../model/filter'
import { useSelectedKey } from '../model/use-selected-key'
import styles from './AccountListPanel.module.css'

const RECENT_SHOWN = 5

/** Левая панель: поиск, выбор плана, фильтры и сам список счетов. */
export function AccountListPanel() {
  const state = useCatalog()
  const catalog = state.catalog
  const { domain, favorites, recent } = usePreferences()
  const { strings, language } = useStrings()
  const filter = useListFilter()
  const selectedKey = useSelectedKey(catalog)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [showScrollUp, setShowScrollUp] = useState(false)

  useEffect(() => {
    void loadCatalog()
  }, [])

  // Поиск по 2–3 тысячам счетов идет «в фоне»: ввод в поле не подтормаживает.
  const query = useDeferredValue(filter.query)
  const searching = query.trim() !== ''
  const flat = searching || filter.onlyFavorites

  const sections = useMemo(() => catalog?.sections(domain) ?? [], [catalog, domain])
  const section = sections.some((s) => s.account.key === filter.section) ? filter.section : null

  const items = useMemo(() => {
    if (!catalog) return []
    const found = catalog.search(domain, query, language, section)
    return filter.onlyFavorites ? found.filter((e) => favorites.includes(e.account.key)) : found
  }, [catalog, domain, query, language, section, filter.onlyFavorites, favorites])

  const recentEntries = useMemo(() => {
    if (!catalog || flat || section !== null) return []
    return recent
      .map((key) => catalog.find(key))
      .filter((e): e is Entry => e !== undefined && e.account.domain === domain)
      .slice(0, RECENT_SHOWN)
  }, [catalog, flat, section, recent, domain])

  // Новый фильтр — новый список: начинаем его сверху.
  const filterKey = `${domain}|${filter.onlyFavorites}|${query}|${section}`
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [filterKey])

  const scrollToTop = () => scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <div className={styles.panel}>
      <header className={styles.top}>
        <Link href="/" className={styles.brand}>
          <Logo size={32} />
          <h1 className={styles.title}>{strings.appTitle}</h1>
        </Link>
        <IconLink href="/settings" icon="settings" label={strings.settings} />
      </header>

      <div className={styles.controls}>
        <SearchField value={filter.query} onChange={filterActions.setQuery} />
        <DomainSelector onChange={() => filterActions.setSection(null)} />
        <FilterRow
          sections={sections}
          section={section}
          onSectionChange={filterActions.setSection}
          onlyFavorites={filter.onlyFavorites}
          onOnlyFavoritesChange={filterActions.setOnlyFavorites}
        />
        {catalog && (flat || section !== null) && (
          <p className={styles.count} aria-live="polite">
            {flat ? strings.foundCount(items.length) : strings.accountsCount(items.length)}
          </p>
        )}
      </div>

      <div
        ref={scrollRef}
        className={styles.scroll}
        onScroll={(e) => setShowScrollUp(e.currentTarget.scrollTop > 600)}
      >
        {state.status === 'error' ? (
          <CenteredMessage>
            {strings.loadError}
            <Button onClick={() => void loadCatalog()}>{strings.retry}</Button>
          </CenteredMessage>
        ) : !catalog ? (
          <CenteredMessage>
            <Spinner label={strings.loading} />
          </CenteredMessage>
        ) : items.length === 0 ? (
          <CenteredMessage>
            {filter.onlyFavorites && !searching ? strings.noFavorites : strings.nothingFound}
          </CenteredMessage>
        ) : (
          <>
            {recentEntries.length > 0 && (
              <section className={styles.recent} aria-label={strings.recent}>
                <div className={styles.recentHead}>
                  <h2>{strings.recent}</h2>
                  <button type="button" className={styles.textButton} onClick={preferencesActions.clearRecent}>
                    {strings.clear}
                  </button>
                </div>
                <ul className={styles.list}>
                  {recentEntries.map((entry) => (
                    <AccountRow
                      key={entry.account.key}
                      entry={entry}
                      language={language}
                      flat
                      action={<FavoriteButton accountKey={entry.account.key} />}
                    />
                  ))}
                </ul>
              </section>
            )}
            <ul className={styles.list}>
              {items.map((entry) => (
                <AccountRow
                  key={entry.account.key}
                  entry={entry}
                  language={language}
                  flat={flat}
                  selected={entry.account.key === selectedKey}
                  action={<FavoriteButton accountKey={entry.account.key} />}
                />
              ))}
            </ul>
          </>
        )}
      </div>

      {showScrollUp && (
        <button type="button" className={styles.fab} onClick={scrollToTop} aria-label={strings.scrollToTop}>
          <Icon name="arrowUp" />
        </button>
      )}
    </div>
  )
}
