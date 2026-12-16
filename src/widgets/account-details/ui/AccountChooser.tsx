'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { accountHref, type AccountLink } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { Icon, IconLink, Spinner } from '@/shared/ui'
import styles from './AccountChooser.module.css'

type PlanLink = Omit<AccountLink, 'description'>

// Короткая ссылка /account/<номер>: один план — сразу открываем счет, несколько — даем выбрать.
export function AccountChooser({ links }: { links: PlanLink[] }) {
  const { strings, language } = useStrings()
  const router = useRouter()
  const single = links.length === 1 ? links[0] : undefined

  useEffect(() => {
    if (single) router.replace(accountHref(single.domain, single.number))
  }, [single, router])

  if (single) return <Spinner label={strings.loading} />

  return (
    <article>
      <header className={styles.toolbar}>
        <IconLink href="/accounts" icon="back" label={strings.toList} className={styles.back} />
        <h1>{strings.numberInPlans(links[0]!.number)}</h1>
      </header>
      <ul className={styles.list}>
        {links.map((l) => (
          <li key={l.key}>
            <Link href={accountHref(l.domain, l.number)}>
              <span className={styles.domain}>{strings.domainFull[l.domain]}</span>
              <span className={styles.name}>{l.name[language]}</span>
              <Icon name="chevronRight" className={styles.chevron} />
            </Link>
          </li>
        ))}
      </ul>
    </article>
  )
}
