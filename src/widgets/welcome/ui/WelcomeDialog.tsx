'use client'

import { usePathname } from 'next/navigation'
import { parseCatalogPath } from '@/entities/account'
import { preferences, usePreferences } from '@/entities/preferences'
import { APP_BRAND } from '@/shared/config'
import { HTML_LANG, LANGUAGE_NAME, LANGUAGES, STRINGS } from '@/shared/i18n'
import { useHydrated } from '@/shared/lib/react'
import { Logo } from '@/shared/ui'
import styles from './WelcomeDialog.module.css'

export function WelcomeDialog() {
  const hydrated = useHydrated()
  const { onboarded } = usePreferences()
  const location = parseCatalogPath(usePathname())
  // Только на входе в справочник: лендинг и счет, открытый по ссылке, экран не закрывает.
  if (!hydrated || onboarded || !location || location.slug) return null

  // Первый экран всегда на таджикском, выбор языка — на всех трех.
  const strings = STRINGS.tj
  return (
    <div className={styles.backdrop}>
      <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="welcome-title">
        <Logo size={88} />
        <p className={styles.brand}>{APP_BRAND}</p>
        <h2 id="welcome-title" className={styles.title}>
          {strings.welcomeTitle}
        </h2>
        <p className={styles.text}>{strings.welcomeText}</p>
        <p className={styles.choose}>{LANGUAGES.map((l) => STRINGS[l].chooseLanguage).join(' · ')}</p>
        <div className={styles.languages}>
          {LANGUAGES.map((l) => (
            <button
              key={l}
              type="button"
              lang={HTML_LANG[l]}
              className={styles.language}
              onClick={() => preferences.completeOnboarding(l)}
            >
              {LANGUAGE_NAME[l]}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
