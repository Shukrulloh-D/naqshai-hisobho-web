'use client'

import { useStrings } from '@/entities/preferences'
import { PreferencesForm } from '@/features/change-preferences'
import { ExportPlan } from '@/features/export-plan'
import { ACCOUNT_DOMAINS, APP_BRAND, APP_VERSION, TELEGRAM_URL } from '@/shared/config'
import { ButtonLink, Card, IconLink, Logo } from '@/shared/ui'
import styles from './Settings.module.css'

export function Settings() {
  const { strings } = useStrings()

  return (
    <>
      <header className={styles.toolbar}>
        <IconLink href="/accounts" icon="back" label={strings.back} />
        <h1>{strings.settings}</h1>
      </header>

      <div className={styles.content}>
        <PreferencesForm />

        <ExportPlan />

        <Card title={strings.about}>
          <div className={styles.about}>
            <p className={styles.brand}>
              <Logo size={48} />
              {APP_BRAND}
            </p>
            <p>{strings.aboutText}</p>
            <h3>{strings.legalBasisTitle}</h3>
            {ACCOUNT_DOMAINS.map((d) => (
              <p key={d} className={styles.small}>
                {strings.legalBasis[d]}
              </p>
            ))}
            <p className={styles.small}>{strings.dataSource}</p>
            <p className={styles.muted}>{strings.disclaimer}</p>
            <p>{strings.feedbackHint}</p>
            <ButtonLink href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
              {strings.feedbackButton}
            </ButtonLink>
            <p className={styles.muted}>{strings.version(APP_VERSION)}</p>
          </div>
        </Card>
      </div>
    </>
  )
}
