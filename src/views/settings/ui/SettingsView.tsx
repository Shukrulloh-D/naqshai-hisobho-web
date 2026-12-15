'use client'

import { useStrings } from '@/entities/preferences'
import { PreferencesForm } from '@/features/change-preferences'
import { ACCOUNT_DOMAINS } from '@/shared/config/domains'
import { APP_BRAND, APP_VERSION, TELEGRAM_URL } from '@/shared/config/site'
import { ButtonLink, Card, IconLink, Logo } from '@/shared/ui'
import styles from './SettingsView.module.css'

export function SettingsView() {
  const { strings } = useStrings()
  return (
    <div className={styles.page}>
      <header className={styles.bar}>
        <IconLink href="/" icon="back" label={strings.back} />
        <h1 className={styles.title}>{strings.settings}</h1>
      </header>

      <div className={styles.content}>
        <PreferencesForm />

        <Card title={strings.about}>
          <div className={styles.about}>
            <div className={styles.brand}>
              <Logo size={48} />
              <span>{APP_BRAND}</span>
            </div>
            <p>{strings.aboutText}</p>
            <h3>{strings.legalBasisTitle}</h3>
            {ACCOUNT_DOMAINS.map((d) => (
              <p key={d} className={styles.small}>
                {strings.legalBasis[d]}
              </p>
            ))}
            <p className={styles.small}>{strings.dataSource}</p>
            <p className={`${styles.small} ${styles.muted}`}>{strings.disclaimer}</p>
            <p>{strings.feedbackHint}</p>
            <ButtonLink href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
              {strings.feedbackButton}
            </ButtonLink>
            <p className={`${styles.small} ${styles.muted}`}>{strings.version(APP_VERSION)}</p>
          </div>
        </Card>
      </div>
    </div>
  )
}
