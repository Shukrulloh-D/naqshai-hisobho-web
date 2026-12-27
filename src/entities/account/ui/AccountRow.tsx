import type { CSSProperties, ReactNode } from 'react'
import type { Language } from '@/shared/i18n'
import { cx } from '@/shared/lib'
import { NumberBadge } from '@/shared/ui'
import { accountHref } from '../lib/slug'
import { hasMatch, highlight, matchReason } from '../model/search/highlight'
import type { Entry } from '../model/types'
import styles from './AccountRow.module.css'
import { CatalogLink } from './CatalogLink'

interface AccountRowProps {
  entry: Entry
  language: Language
  // Плоский список (поиск, избранное): без отступов, с названием родителя.
  flat?: boolean
  selected?: boolean
  // Совпавшие с запросом слова (Catalog.search).
  marks?: ReadonlySet<string>
  action?: ReactNode
}

const NO_MARKS: ReadonlySet<string> = new Set()

export function AccountRow({ entry, language, flat = false, selected = false, marks = NO_MARKS, action }: AccountRowProps) {
  const { account, parent, depth, children } = entry
  const isSection = depth === 0 && !flat
  const indent = flat ? 0 : Math.min(Math.max(depth - 1, 0), 3)

  const reason = matchReason(entry, language, marks)
  const note = reason ?? (flat && parent ? parent.account.name[language] : null)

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
            <Marked text={account.name[language]} marks={marks} />
          </span>
          {note && (
            <span className={styles.parent}>
              <Marked text={note} marks={hasMatch(account.name[language], marks) ? NO_MARKS : marks} />
            </span>
          )}
        </span>
      </CatalogLink>
      {action}
    </li>
  )
}

function Marked({ text, marks }: { text: string; marks: ReadonlySet<string> }) {
  if (!hasMatch(text, marks)) return text
  return highlight(text, marks).map((segment, i) =>
    segment.marked ? (
      <mark key={i} className={styles.mark}>
        {segment.text}
      </mark>
    ) : (
      segment.text
    ),
  )
}
