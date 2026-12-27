'use client'

import Link from 'next/link'
import { useState } from 'react'
import { accountHref } from '@/entities/account'
import { ENTRY_TOPICS, filterTopics } from '@/entities/journal-entry'
import { useStrings } from '@/entities/preferences'
import type { Localized } from '@/shared/i18n'
import { useTitle } from '@/shared/lib/react'
import { IconLink } from '@/shared/ui'
import { ENTRY_STRINGS } from '../strings'
import styles from './JournalEntries.module.css'

// Адрес самого PDF на сайте Минфина меняется, страница со списком документов — постоянная.
const SOURCE_URL = 'https://moliya.tj/Documents/Index/366'

// names — названия только тех счетов, что есть в проводках: их собирает серверная страница при сборке.
export function JournalEntries({ names }: { names: Record<string, Localized> }) {
  const { strings, language } = useStrings()
  const text = ENTRY_STRINGS[language]
  const [query, setQuery] = useState('')
  const topics = filterTopics(ENTRY_TOPICS, names, query, language)
  useTitle(text.title)

  const accounts = (numbers: string[]) => (
    <ul className={styles.accounts}>
      {numbers.map((number) => (
        <li key={number}>
          <Link href={accountHref('business', number)} prefetch={false}>
            {number}
          </Link>{' '}
          {names[number]?.[language]}
        </li>
      ))}
    </ul>
  )

  return (
    <>
      <header className={styles.toolbar}>
        <IconLink href="/accounts/business" icon="back" label={strings.back} />
        <h1>{text.title}</h1>
      </header>

      <main className={styles.content}>
        <p className={styles.lead}>{text.lead}</p>
        <input
          type="search"
          className={styles.search}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={text.search}
          aria-label={text.search}
          autoComplete="off"
        />

        <div role="status">{topics.length === 0 && <p>{text.nothingFound}</p>}</div>

        {topics.map((topic) => (
          <section key={topic.id} id={topic.id} className={styles.topic}>
            <h2 id={`${topic.id}-title`}>{topic.title[language]}</h2>
            <table aria-labelledby={`${topic.id}-title`}>
              <thead>
                <tr>
                  <th scope="col">{text.operation}</th>
                  <th scope="col">{text.debit}</th>
                  <th scope="col">{text.credit}</th>
                </tr>
              </thead>
              <tbody>
                {topic.entries.map((entry) => (
                  <tr key={entry.text.ru}>
                    <th scope="row">
                      {entry.text[language]}{' '}
                      <span className={styles.page}>{text.page(entry.page[language === 'tj' ? 'tj' : 'ru'])}</span>
                    </th>
                    <td data-label={text.debit}>{accounts(entry.debit)}</td>
                    <td data-label={text.credit}>{accounts(entry.credit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}

        <footer className={styles.footer}>
          <p>
            <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
              {text.source}
            </a>
          </p>
          <p>{text.note}</p>
          <p>{strings.disclaimer}</p>
        </footer>
      </main>
    </>
  )
}
