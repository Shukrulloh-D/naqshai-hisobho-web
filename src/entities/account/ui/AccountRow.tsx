import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import type { Language } from '@/shared/i18n'
import { cx } from '@/shared/lib'
import { NumberBadge } from '@/shared/ui'
import { accountHref } from '../lib/slug'
import type { Entry } from '../model/types'
import styles from './AccountRow.module.css'

interface AccountRowProps {
  entry: Entry
  language: Language
  /** Плоский список (поиск, избранное): без отступов, с названием родителя. */
  flat: boolean
  selected?: boolean
  /** Слот справа — например, кнопка избранного. */
  action?: ReactNode
}

export function AccountRow({ entry, language, flat, selected = false, action }: AccountRowProps) {
  const { account } = entry
  const isHeader = entry.depth === 0 && !flat
  const indent = flat ? 0 : Math.min(Math.max(entry.depth - 1, 0), 3)

  return (
    <li
      className={cx(styles.row, isHeader && styles.header, selected && styles.selected)}
      style={{ '--indent': indent } as CSSProperties}
    >
      <Link
        href={accountHref(account.domain, account.number)}
        className={styles.link}
        aria-current={selected ? 'page' : undefined}
        scroll={false}
      >
        <NumberBadge number={account.number} strong={isHeader} />
        <span className={styles.text}>
          <span className={cx(styles.name, (isHeader || entry.children.length > 0) && styles.bold)}>
            {account.name[language]}
          </span>
          {flat && entry.parent && <span className={styles.parent}>{entry.parent.account.name[language]}</span>}
        </span>
      </Link>
      {action}
    </li>
  )
}
