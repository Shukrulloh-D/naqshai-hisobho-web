'use client'

import { useStrings } from '@/entities/preferences'
import { PreferencesForm } from '@/features/change-preferences'
import { ExportPlan } from '@/features/export-plan'
import { InstallButton, useOfflineReady } from '@/features/install-app'
import { openShortcuts } from '@/features/shortcuts'
import { ACCOUNT_DOMAINS, APP_BRAND, APP_VERSION, TELEGRAM_URL } from '@/shared/config'
import { useTitle } from '@/shared/lib/react'
import { Button, ButtonLink, Card, Icon, IconLink } from '@/shared/ui'
import styles from './Settings.module.css'

export function Settings() {
  const { strings } = useStrings()
  const offlineReady = useOfflineReady()
  useTitle(strings.settings)

  return (
    <>
      <header className={styles.toolbar}>
        <IconLink href="/accounts" icon="back" label={strings.back} />
        <h1>{strings.settings}</h1>
      </header>

      <main className={styles.content}>
        <div>
          <PreferencesForm />
          <div className={`${styles.row} ${styles.keyboard}`}>
            <span>{strings.shortcuts}</span>
            <Button variant="text" onClick={openShortcuts}>
              ?
            </Button>
          </div>
          {offlineReady && (
            <div className={styles.row}>
              <span className={styles.offline}>
                <Icon name="check" size={20} />
                {strings.offlineReady}
              </span>
              <InstallButton />
            </div>
          )}
          <p className={`${styles.muted} ${styles.ios}`}>{strings.installIos}</p>
        </div>

        <ExportPlan />

        <Card title={strings.about}>
          <div className={styles.about}>
            <p>
              <strong>{APP_BRAND}</strong> · {strings.version(APP_VERSION)}
            </p>
            <p>{strings.disclaimer}</p>
            <p>{strings.dataSource}</p>
            <details>
              <summary>{strings.legalBasisTitle}</summary>
              {ACCOUNT_DOMAINS.map((d) => (
                <p key={d}>{strings.legalBasis[d]}</p>
              ))}
            </details>
            <p>{strings.feedbackHint}</p>
            <ButtonLink href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
              {strings.feedbackButton}
            </ButtonLink>
          </div>
        </Card>
      </main>
    </>
  )
}
