'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { ReactNode } from 'react'
import { accountHref, planHref, PlanTable, type PlanCounts } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { accountFilter } from '@/features/account-filter'
import { LanguageSwitch } from '@/features/change-preferences'
import { InstallButton } from '@/features/install-app'
import { ACCOUNT_DOMAINS, APP_BRAND, GOOGLE_PLAY_URL, TELEGRAM_URL } from '@/shared/config'
import { HTML_LANG, LANGUAGE_NAME, LANGUAGES, type Language } from '@/shared/i18n'
import { Button, ButtonLink, Icon, IconLink, Logo } from '@/shared/ui'
import type { LandingAccount } from '../model/types'
import { SampleQuestion, type Question } from './SampleQuestion'
import styles from './Landing.module.css'

interface LandingProps {
  counts: PlanCounts
  rows: LandingAccount[]
  question?: Question
}

// Что умеет сайт и где это найти.
const USES = {
  find: '/accounts',
  read: accountHref('credit', '10101'),
  entries: '/entries',
  learn: '/quiz',
  export: '/settings#export',
  offline: '/#app',
} as const

const formatNumber = (n: number, language: Language) => new Intl.NumberFormat(language === 'en' ? 'en-US' : 'ru-RU').format(n)

export function Landing({ counts, rows, question }: LandingProps) {
  const { strings, language } = useStrings()
  const router = useRouter()
  const total = ACCOUNT_DOMAINS.reduce((sum, d) => sum + counts[d], 0)
  // Первым столбцом идет выбранный язык.
  const languages = [language, ...LANGUAGES.filter((l) => l !== language)]

  function search(query: string) {
    accountFilter.setQuery(query.trim())
    router.push('/accounts')
  }

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <Link href="/" className={styles.brand}>
          <Logo size={28} />
          <span>{APP_BRAND}</span>
        </Link>
        <nav className={styles.nav}>
          <Link href="/accounts">
            <Icon name="book" size={20} />
            {strings.catalog}
          </Link>
          <Link href="/quiz">
            <Icon name="school" size={20} />
            {strings.quiz}
          </Link>
          <Link href="/entries">
            <Icon name="swap" size={20} />
            {strings.entries}
          </Link>
        </nav>
        <LanguageSwitch />
        <IconLink href="/settings" icon="settings" label={strings.settings} className={styles.settings} />
      </header>

      <main>
        <section className={styles.hero}>
          <h1>{strings.landingTitle}</h1>
          <p className={styles.lead}>{strings.landingLead(formatNumber(total, language))}</p>
          {/* Поиск настоящий: открывает справочник с готовым результатом */}
          <form
            role="search"
            className={styles.search}
            onSubmit={(event) => {
              event.preventDefault()
              search(String(new FormData(event.currentTarget).get('q') ?? ''))
            }}
          >
            <input
              name="q"
              type="search"
              placeholder={strings.searchHint}
              aria-label={strings.searchHint}
              autoComplete="off"
              enterKeyHint="search"
            />
            <Button type="submit" variant="filled">
              {strings.landingFind}
            </Button>
          </form>
          <p className={styles.examples}>
            {strings.landingExamples.map((example) => (
              <button key={example} type="button" onClick={() => search(example)}>
                {example}
              </button>
            ))}
          </p>
        </section>

        <Section title={strings.landingUsesTitle}>
          <ul className={styles.uses}>
            {Object.entries(USES).map(([key, href]) => {
              const [title, text] = strings.landingUses[key as keyof typeof USES]
              return (
                <li key={key}>
                  <Link href={href}>{title}</Link>
                  <span>{text}</span>
                </li>
              )
            })}
          </ul>
        </Section>

        <section className={styles.sheet} aria-label={strings.domainFull.credit}>
          <table>
            <thead>
              <tr>
                <th scope="col">№</th>
                {languages.map((l) => (
                  <th key={l} scope="col">
                    {LANGUAGE_NAME[l]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(({ number, name }) => (
                <tr key={number}>
                  <th scope="row">
                    <Link href={accountHref('credit', number)} prefetch={false}>
                      {number}
                    </Link>
                  </th>
                  {languages.map((l) => (
                    <td key={l} lang={HTML_LANG[l]}>
                      {name[l]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <Link href={planHref('credit')} className={styles.more}>
            {strings.landingFullPlan}: {formatNumber(counts.credit, language)}
          </Link>
        </section>

        <Section title={strings.plans}>
          <PlanTable counts={counts} strings={strings} />
          <Link href="/settings#export" className={styles.more}>
            {strings.exportToExcel}
          </Link>
        </Section>

        {question && (
          <Section title={strings.landingQuizTitle}>
            <SampleQuestion {...question} />
            <Link href="/quiz" className={styles.more}>
              {strings.landingQuizMore}
            </Link>
          </Section>
        )}

        <Section id="app" title={strings.landingApp}>
          <p className={styles.text}>{strings.landingOffline}</p>
          <InstallButton className={styles.install} />
          <h3 className={styles.subtitle}>Android</h3>
          <p className={styles.text}>{strings.playText}</p>
          <ButtonLink href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer">
            {strings.playButton}
          </ButtonLink>
          <p className={styles.hint}>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
              {strings.playHint}
            </a>
          </p>
        </Section>
      </main>

      <footer className={styles.footer}>
        <p>{strings.dataSource}</p>
        <p>{strings.disclaimer}</p>
        <p>
          <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
        </p>
      </footer>
    </div>
  )
}

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={styles.section}>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  )
}
