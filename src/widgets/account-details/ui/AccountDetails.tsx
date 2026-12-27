'use client'

import { useEffect } from 'react'
import {
  accountHref,
  CatalogLink,
  planHref,
  resolveDescription,
  sectionLabel,
  type AccountDetails as Details,
} from '@/entities/account'
import { preferences, useStrings } from '@/entities/preferences'
import { ShareButtons } from '@/features/share-account'
import { FavoriteButton } from '@/features/toggle-favorite'
import { HTML_LANG, LANGUAGE_NAME, LANGUAGES } from '@/shared/i18n'
import { useTitle } from '@/shared/lib/react'
import { Card, Icon, NumberBadge } from '@/shared/ui'
import styles from './AccountDetails.module.css'

export function AccountDetails({ account }: { account: Details }) {
  const { strings, language } = useStrings()
  const description = resolveDescription(account, account.ancestors, language)
  useTitle(`${account.number} — ${account.name[language]}`)

  useEffect(() => {
    preferences.addRecent(account.key)
    // Счет открыт по ссылке из другого плана — переключаем список на его план.
    preferences.setDomain(account.domain)
  }, [account.key, account.domain])

  return (
    <article>
      <header className={styles.toolbar}>
        <CatalogLink href={planHref(account.domain)} replace className={styles.back} aria-label={strings.toList}>
          <Icon name="back" size={22} />
        </CatalogLink>
        <CatalogLink href={planHref(account.domain)} className={styles.plan}>
          {strings.domainShort[account.domain]}
        </CatalogLink>
        <FavoriteButton accountKey={account.key} />
        <ShareButtons account={account} />
      </header>

      <div className={styles.content}>
        {account.ancestors.length > 0 && (
          <nav aria-label={strings.chart}>
            <ol className={styles.path}>
              {account.ancestors.map((a) => (
                <li key={a.key}>
                  <CatalogLink href={accountHref(a.domain, a.number)}>
                    {sectionLabel(a.name[language])}
                  </CatalogLink>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <h1 className={styles.title}>
          <span className={styles.number}>{account.number}</span> {account.name[language]}
        </h1>

        {description.text && (
          <Card title={description.group ? strings.groupDescription(description.group.number) : strings.description}>
            {description.inRussian && <p className={styles.note}>{strings.officialTextInRussian}</p>}
            <p className={styles.description} lang={description.inRussian ? 'ru' : undefined}>
              {description.text}
            </p>
          </Card>
        )}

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
          <Card title={`${strings.subaccounts} · ${account.children.length}`}>
            <ul className={styles.children}>
              {account.children.map((c) => (
                <li key={c.key}>
                  <CatalogLink href={accountHref(c.domain, c.number)}>
                    <NumberBadge number={c.number} />
                    <span>{c.name[language]}</span>
                  </CatalogLink>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>
    </article>
  )
}
