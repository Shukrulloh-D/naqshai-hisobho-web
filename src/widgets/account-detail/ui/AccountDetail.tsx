'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { accountHref, resolveDescription, type AccountDetailData } from '@/entities/account'
import { preferencesActions, useStrings } from '@/entities/preferences'
import { ShareActions } from '@/features/share-account'
import { FavoriteButton } from '@/features/toggle-favorite'
import { LANGUAGE_HTML_CODE, LANGUAGE_NATIVE_NAME, LANGUAGES } from '@/shared/i18n'
import { Card, Icon, IconLink, NumberBadge } from '@/shared/ui'
import styles from './AccountDetail.module.css'

/** Карточка счета: путь по иерархии, название, описание, переводы, вложенные счета. */
export function AccountDetail({ data }: { data: AccountDetailData }) {
  const { strings, language } = useStrings()
  const { text, describedBy, shownInRussian } = resolveDescription(data, data.ancestors, language)

  useEffect(() => {
    preferencesActions.addRecent(data.key)
    // Открыли счет по ссылке из другого плана — список слева переключается на его план.
    preferencesActions.setDomain(data.domain)
  }, [data.key, data.domain])

  return (
    <article className={styles.detail}>
      <header className={styles.bar}>
        <IconLink href="/" icon="back" label={strings.toList} className={styles.back} />
        <span className={styles.barNumber}>{data.number}</span>
        <div className={styles.actions}>
          <FavoriteButton accountKey={data.key} />
          <ShareActions account={data} />
        </div>
      </header>

      <div className={styles.content}>
        {data.ancestors.length > 0 && (
          <nav aria-label={strings.chart}>
            <ol className={styles.path}>
              {data.ancestors.map((a) => (
                <li key={a.key}>
                  <Link href={accountHref(a.domain, a.number)} scroll={false}>
                    {a.number} · {a.name[language]}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className={styles.head}>
          <NumberBadge number={data.number} strong />
          <p className={styles.domain}>{strings.domainFull[data.domain]}</p>
          <h1 className={styles.name}>{data.name[language]}</h1>
        </div>

        <Card title={describedBy ? strings.groupDescription(describedBy.number) : strings.description}>
          {shownInRussian && <p className={styles.note}>{strings.officialTextInRussian}</p>}
          {text ? (
            <p className={styles.description} lang={shownInRussian ? 'ru' : undefined}>
              {text}
            </p>
          ) : (
            <p className={styles.muted}>{strings.noDescription}</p>
          )}
        </Card>

        <Card title={strings.inOtherLanguages}>
          <dl className={styles.translations}>
            {LANGUAGES.filter((l) => l !== language).map((l) => (
              <div key={l}>
                <dt>{LANGUAGE_NATIVE_NAME[l]}</dt>
                <dd lang={LANGUAGE_HTML_CODE[l]}>{data.name[l]}</dd>
              </div>
            ))}
          </dl>
        </Card>

        {data.children.length > 0 && (
          <section>
            <h2 className={styles.childrenTitle}>
              {strings.subaccounts} · {data.children.length}
            </h2>
            <ul className={styles.children}>
              {data.children.map((c) => (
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
