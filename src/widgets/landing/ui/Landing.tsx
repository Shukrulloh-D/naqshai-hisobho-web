'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { AccountLink } from '@/entities/account'
import { preferences, useStrings } from '@/entities/preferences'
import { ACCOUNT_DOMAINS, APP_BRAND, APP_VERSION, GOOGLE_PLAY_URL, TELEGRAM_URL, type AccountDomain } from '@/shared/config'
import { HTML_LANG, LANGUAGE_NAME, LANGUAGES, type Language } from '@/shared/i18n'
import { ButtonLink, ButtonNavLink, Icon, IconLink, Logo, type IconName } from '@/shared/ui'
import styles from './Landing.module.css'

interface LandingProps {
  counts: Record<AccountDomain, number>
  sample: Omit<AccountLink, 'description'>
}

const FEATURE_ICONS = {
  languages: 'translate',
  search: 'search',
  quiz: 'school',
  export: 'download',
  offline: 'wifiOff',
  free: 'heart',
} satisfies Record<string, IconName>

const formatNumber = (n: number, language: Language) => new Intl.NumberFormat(language === 'en' ? 'en-US' : 'ru-RU').format(n)

export function Landing({ counts, sample }: LandingProps) {
  const { strings, language } = useStrings()
  const router = useRouter()
  const total = ACCOUNT_DOMAINS.reduce((sum, d) => sum + counts[d], 0)

  function openPlan(domain: AccountDomain) {
    preferences.setDomain(domain)
    router.push('/accounts')
  }

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <Link href="/" className={styles.brand}>
          <Logo size={32} />
          {APP_BRAND}
        </Link>
        <nav className={styles.nav}>
          <Link href="/accounts">{strings.catalog}</Link>
          <Link href="/quiz">{strings.quiz}</Link>
          <IconLink href="/settings" icon="settings" label={strings.settings} />
        </nav>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <h1>{strings.landingTitle}</h1>
            <p className={styles.lead}>{strings.landingLead}</p>
            <div className={styles.actions}>
              <ButtonNavLink href="/accounts" variant="filled" className={styles.big}>
                <Icon name="search" size={20} />
                {strings.openCatalog}
              </ButtonNavLink>
              <ButtonNavLink href="/quiz" className={styles.big}>
                <Icon name="school" size={20} />
                {strings.takeQuiz}
              </ButtonNavLink>
            </div>
          </div>

          {/* Пример карточки: один счет сразу на трех языках */}
          <Link href="/accounts" className={styles.preview} aria-hidden="true" tabIndex={-1}>
            <span className={styles.previewNumber}>{sample.number}</span>
            {LANGUAGES.map((l) => (
              <span key={l} className={styles.previewRow} lang={HTML_LANG[l]}>
                <small>{LANGUAGE_NAME[l]}</small>
                {sample.name[l]}
              </span>
            ))}
          </Link>
        </section>

        <section className={styles.section}>
          <h2>{strings.problemTitle}</h2>
          <div className={styles.problem}>
            <p>{strings.problemText}</p>
            <p className={styles.solution}>{strings.solutionText}</p>
          </div>
        </section>

        <section className={styles.section}>
          <h2>{strings.statsTitle}</h2>
          <ul className={styles.stats}>
            {ACCOUNT_DOMAINS.map((d) => (
              <li key={d}>
                <button type="button" onClick={() => openPlan(d)}>
                  <strong>{formatNumber(counts[d], language)}</strong>
                  <span>{strings.domainFull[d]}</span>
                  <Icon name="chevronRight" className={styles.statArrow} />
                </button>
              </li>
            ))}
          </ul>
          <p className={styles.total}>{strings.statsTotal(formatNumber(total, language))}</p>
        </section>

        <section className={styles.section}>
          <h2>{strings.featuresTitle}</h2>
          <ul className={styles.features}>
            {Object.entries(FEATURE_ICONS).map(([key, icon]) => {
              const [title, text] = strings.features[key as keyof typeof FEATURE_ICONS]
              return (
                <li key={key}>
                  <span className={styles.featureIcon}>
                    <Icon name={icon} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              )
            })}
          </ul>
        </section>

        <section className={`${styles.section} ${styles.play}`}>
          <Icon name="android" size={40} className={styles.playIcon} />
          <div>
            <h2>{strings.playTitle}</h2>
            <p>{strings.playText}</p>
            <div className={styles.actions}>
              <ButtonLink href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer" className={styles.big}>
                {strings.playButton}
              </ButtonLink>
            </div>
            <p className={styles.hint}>
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
                {strings.playHint}
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>{strings.disclaimer}</p>
        <p>
          {APP_BRAND} · {strings.version(APP_VERSION)} ·{' '}
          <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
        </p>
      </footer>
    </div>
  )
}
