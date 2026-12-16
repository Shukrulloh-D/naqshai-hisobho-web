'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { accountHref, resolveDescription, type AccountDetails as Details } from '@/entities/account'
import { preferences, useStrings } from '@/entities/preferences'
import { ShareButtons } from '@/features/share-account'
import { FavoriteButton } from '@/features/toggle-favorite'
import { APP_BRAND } from '@/shared/config'
import { HTML_LANG, LANGUAGE_NAME, LANGUAGES } from '@/shared/i18n'
import { Card, Icon, IconLink, NumberBadge } from '@/shared/ui'
import styles from './AccountDetails.module.css'

export function AccountDetails({ account }: { account: Details }) {
  const { strings, language } = useStrings()
  const description = resolveDescription(account, account.ancestors, language)

  useEffect(() => {
    preferences.addRecent(account.key)
    // Счет открыт по ссылке из другого плана — переключаем список на его план.
    preferences.setDomain(account.domain)
  }, [account.key, account.domain])

  // Заголовок вкладки — на выбранном языке (из HTML приходит таджикский).
  useEffect(() => {
    document.title = `${account.number} — ${account.name[language]} · ${APP_BRAND}`
  }, [account.number, account.name, language])

  return (
    <article>
      <header className={styles.toolbar}>
        <IconLink href="/accounts" icon="back" label={strings.toList} className={styles.back} />
        <span className={styles.number}>{account.number}</span>
        <FavoriteButton accountKey={account.key} />
        <ShareButtons account={account} />
      </header>

      <div className={styles.content}>
        {account.ancestors.length > 0 && (
          <nav aria-label={strings.chart}>
            <ol className={styles.path}>
              {account.ancestors.map((a) => (
                <li key={a.key}>
                  <Link href={accountHref(a.domain, a.number)} scroll={false}>
                    {a.number} · {a.name[language]}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div>
          <NumberBadge number={account.number} strong />
          <p className={styles.domain}>{strings.domainFull[account.domain]}</p>
          <h1 className={styles.title}>{account.name[language]}</h1>
        </div>

        <Card title={description.group ? strings.groupDescription(description.group.number) : strings.description}>
          {description.inRussian && <p className={styles.note}>{strings.officialTextInRussian}</p>}
          {description.text ? (
            <p className={styles.description} lang={description.inRussian ? 'ru' : undefined}>
              {description.text}
            </p>
          ) : (
            <p className={styles.muted}>{strings.noDescription}</p>
          )}
        </Card>

        <Card title={strings.inOtherLanguages}>
          <dl className={styles.translations}>
            {LANGUAGES.filter((l) => l !== language).map((l) => (
              <div key={l}>
                <dt>{LANGUAGE_NAME[l]}</dt>
                <dd lang={HTML_LANG[l]}>{account.name[l]}</dd>
              </div>
            ))}
          </dl>
        </Card>

        {account.children.length > 0 && (
          <section>
            <h2 className={styles.childrenTitle}>
              {strings.subaccounts} · {account.children.length}
            </h2>
            <ul className={styles.children}>
              {account.children.map((c) => (
                <li key={c.key}>
                  <Link href={accountHref(c.domain, c.number)} scroll={false}>
                    <span className={styles.childNumber}>{c.number}</span>
                    <span className={styles.childName}>{c.name[language]}</span>
                    <Icon name="chevronRight" className={styles.chevron} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  )
}
