'use client'

import { preferences, useStrings } from '@/entities/preferences'
import { HTML_LANG, LANGUAGE_NAME, LANGUAGES } from '@/shared/i18n'
import styles from './LanguageSwitch.module.css'

const SHORT = { tj: 'ТҶ', ru: 'РУ', en: 'EN' }

export function LanguageSwitch() {
  const { strings, language } = useStrings()
  return (
    <div className={styles.switch} role="group" aria-label={strings.language}>
      {LANGUAGES.map((l) => (
        <button
          key={l}
          type="button"
          lang={HTML_LANG[l]}
          aria-label={LANGUAGE_NAME[l]}
          aria-pressed={l === language}
          onClick={() => preferences.completeOnboarding(l)}
        >
          {SHORT[l]}
        </button>
      ))}
    </div>
  )
}
