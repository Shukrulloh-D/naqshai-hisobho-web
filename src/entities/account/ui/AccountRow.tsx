import type { CSSProperties, ReactNode } from 'react'
import type { Language } from '@/shared/i18n'
import { cx } from '@/shared/lib'
import { NumberBadge } from '@/shared/ui'
import { accountHref } from '../lib/slug'
import type { Entry } from '../model/types'
import styles from './AccountRow.module.css'
import { CatalogLink } from './CatalogLink'

interface AccountRowProps {
  entry: Entry
  language: Language
  // Плоский список (поиск, избранное): без отступов, с названием родителя.
  flat?: boolean
  selected?: boolean
  action?: ReactNode
}

export function AccountRow({ entry, language, flat = false, selected = false, action }: AccountRowProps) {
  const { account, parent, depth, children } = entry
  const isSection = depth === 0 && !flat
  const indent = flat ? 0 : Math.min(Math.max(depth - 1, 0), 3)

  return (
    <li
      data-row
      className={cx(styles.row, isSection && styles.section, selected && styles.selected)}
      style={{ '--indent': indent } as CSSProperties}
    >
      <CatalogLink
        href={accountHref(account.domain, account.number)}
        className={styles.link}
        aria-current={selected ? 'page' : undefined}
      >
        <NumberBadge number={account.number} strong={isSection} />
        <span className={styles.text}>
          <span className={cx(styles.name, (isSection || children.length > 0) && styles.bold)}>
            {account.name[language]}
          </span>
          {flat && parent && <span className={styles.parent}>{parent.account.name[language]}</span>}
        </span>
      </CatalogLink>
      {action}
    </li>
  )
}
