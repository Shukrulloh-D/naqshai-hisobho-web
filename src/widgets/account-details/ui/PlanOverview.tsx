'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { accountHref, CatalogLink, sectionLabel, type Plan } from '@/entities/account'
import { preferences, useStrings } from '@/entities/preferences'
import { useTitle } from '@/shared/lib/react'
import { NumberBadge } from '@/shared/ui'
import styles from './Plan.module.css'

// Оглавление плана: на широком экране видно весь план целиком, пока счет не выбран.
export function PlanOverview({ plan: { domain, count, sections } }: { plan: Plan }) {
  const { strings, language } = useStrings()
  useTitle(strings.domainFull[domain])

  useEffect(() => {
    preferences.setDomain(domain)
  }, [domain])

  return (
    <article className={styles.page}>
      <h1>{strings.domainFull[domain]}</h1>
      <p className={styles.meta}>
        {strings.planSource[domain]} · {strings.accountsCount(count)}
        {domain === 'business' && (
          <>
            {' · '}
            <Link href="/entries">{strings.entries}</Link>
          </>
        )}
      </p>
      {sections.map((section) => (
        <section key={section.number} className={styles.section}>
          <h2>
            <CatalogLink href={accountHref(domain, section.number)}>{sectionLabel(section.name[language])}</CatalogLink>
          </h2>
          <ul>
            {section.groups.map((group) => (
              <li key={group.number}>
                <CatalogLink href={accountHref(domain, group.number)}>
                  <NumberBadge number={group.number} />
                  <span>{group.name[language]}</span>
                </CatalogLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  )
}
