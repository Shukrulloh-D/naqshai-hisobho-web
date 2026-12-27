'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useDeferredValue, useEffect, useRef, useState } from 'react'
import { AccountRow, loadCatalog, useCatalog, type Entry } from '@/entities/account'
import { preferences, usePreferences, useStrings } from '@/entities/preferences'
import { DomainTabs, SearchField, SectionFilter, useAccountFilter } from '@/features/account-filter'
import { FavoriteButton } from '@/features/toggle-favorite'
import { Button, ButtonNavLink, CenteredMessage, Icon, IconLink, Logo, Spinner } from '@/shared/ui'
import styles from './AccountListPanel.module.css'
import { OtherPlans } from './OtherPlans'

const RECENT_LIMIT = 5

export function AccountListPanel() {
  const { status, catalog } = useCatalog()
  const { domain, favorites, recent } = usePreferences()
  const { strings, language } = useStrings()
  const filter = useAccountFilter()
  const params = useParams<{ number?: string; domain?: string }>()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [showScrollUp, setShowScrollUp] = useState(false)

  useEffect(() => {
    loadCatalog()
  }, [])

  // Список пересчитывается в фоне, поэтому ввод не тормозит даже на 2600 счетах.
  const query = useDeferredValue(filter.query)
  const searching = query.trim() !== ''
  const flat = searching || filter.onlyFavorites

  const sections = catalog?.sections(domain) ?? []
  const section = sections.some((s) => s.account.key === filter.section) ? filter.section : null
  const selected =
    params.domain && params.number ? catalog?.findBySlug(params.domain, decodeURIComponent(params.number)) : undefined

  const found = catalog?.search(domain, query, language, section)
  let items = found?.entries ?? []
  if (filter.onlyFavorites) {
    const favoriteKeys = new Set(favorites)
    items = items.filter((e) => favoriteKeys.has(e.account.key))
  }

  const recentItems =
    !catalog || flat || section
      ? []
      : recent
          .map((key) => catalog.find(key))
          .filter((e): e is Entry => e?.account.domain === domain)
          .slice(0, RECENT_LIMIT)

  const filterKey = `${domain}|${filter.onlyFavorites}|${query}|${section}`
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [filterKey])

  function renderList() {
    if (status === 'error') {
      return (
        <CenteredMessage>
          {strings.loadError}
          <Button onClick={loadCatalog}>{strings.retry}</Button>
        </CenteredMessage>
      )
    }
    if (!catalog) {
      return (
        <CenteredMessage>
          <Spinner label={strings.loading} />
        </CenteredMessage>
      )
    }
    if (items.length === 0) {
      return (
        <CenteredMessage>
          {filter.onlyFavorites && !searching ? strings.noFavorites : strings.nothingFound}
          {searching && !filter.onlyFavorites && <OtherPlans catalog={catalog} query={query} hasSection={!!section} />}
        </CenteredMessage>
      )
    }
    return (
      <>
        {recentItems.length > 0 && (
          <section className={styles.recent}>
            <div className={styles.recentHeader}>
              <h2>{strings.recent}</h2>
              <button type="button" onClick={preferences.clearRecent}>
                {strings.clear}
              </button>
            </div>
            <ul>
              {recentItems.map((entry) => (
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
        <ul>
          {items.map((entry) => (
            <AccountRow
              key={entry.account.key}
              entry={entry}
              language={language}
              flat={flat}
              selected={entry === selected}
              marks={found?.marks}
              action={<FavoriteButton accountKey={entry.account.key} />}
            />
          ))}
        </ul>
      </>
    )
  }

  return (
    <div className={styles.panel}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          <Logo size={32} />
          <h1>{strings.appTitle}</h1>
        </Link>
        <nav className={styles.headerActions}>
          <ButtonNavLink href="/quiz" className={styles.quizLink}>
            <Icon name="school" size={20} />
            {strings.quiz}
          </ButtonNavLink>
          <IconLink href="/settings" icon="settings" label={strings.settings} />
        </nav>
      </header>

      <div className={styles.controls}>
        <SearchField />
        <DomainTabs />
        {catalog && <SectionFilter sections={sections} />}
        {catalog && (flat || section) && (
          <p className={styles.count} aria-live="polite">
            {flat ? strings.foundCount(items.length) : strings.accountsCount(items.length)}
          </p>
        )}
      </div>

      <div ref={scrollRef} className={styles.scroll} onScroll={(e) => setShowScrollUp(e.currentTarget.scrollTop > 600)}>
        {renderList()}
      </div>

      {showScrollUp && (
        <button
          type="button"
          className={styles.scrollUp}
          aria-label={strings.scrollToTop}
          onClick={() => scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <Icon name="arrowUp" />
        </button>
      )}
    </div>
  )
}
